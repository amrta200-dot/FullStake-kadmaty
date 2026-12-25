import Project from "../models/projects.js";
import Offer from "../models/offers.js";
import mongoose from "mongoose";
const createProject = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            specialization,
            budget,
            duration,
            workLocation,
            images,
        } = req.body;

        const project = await Project.create({
            customer: req.user.id,
            title,
            description,
            category,
            specialization,
            budget,
            duration,
            workLocation,
            images: req.images || []
            
        });

        return res.status(201).json({
            success: true,
            message: "Project created successfully",
            project,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const updateProjectAPI = async (req, res) => {
    try {
        const { id } = req.params;
        const project = await Project.findById(id);
        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }
        if (project.customer.toString() !== req.id.toString()) {
            return res.status(403).json({
                message: "Access denied. You are not the project owner."
            });
        }
        if (!["OPEN", "CLOSED"].includes(project.status)) {
            return res.status(400).json({
                message: "You cannot edit a project that is in progress or completed."
            });
        }
        const allowedFields = [
            "title",
            "description",
            "category",
            "specialization",
            "budget",
            "duration",
            "workLocation",
            "images"
        ];
        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                project[field] = req.body[field];
            }
        });
        await project.save();
        return res.status(200).json({
            message: "Project updated successfully",
            project
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

const updateProjectStatusAPI = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const project = await Project.findById(id);
        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }
        if (project.customer.toString() !== req.id.toString()) {
            return res.status(403).json({
                message: "Access denied. You are not the project owner."
            });
        }
        const allowedTransitions = {
            OPEN: ["CLOSED"],
            CLOSED: ["OPEN"],
            IN_PROGRESS: [],
            COMPLETION_REQUESTED: [],
            COMPLETED: []
        };
        if (!allowedTransitions[project.status]?.includes(status)) {
            return res.status(400).json({
                message: `Cannot change project status from ${project.status} to ${status}`
            });
        }
        project.status = status;
        await project.save();
        return res.status(200).json({
            message: "Project status updated successfully",
            project
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


const deleteProjectAPI = async (req, res) => {
    try {
        const { id } = req.params;
        const project = await Project.findById(id);
        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }
        // التأكد أن المشروع يخص العميل الحالي
        if (project.customer.toString() !== req.id.toString()) {
            return res.status(403).json({ message: "Access denied. You are not the project owner." });
        }
        // منع حذف مشروع بدأ تنفيذه أو انتهى
        if (!["OPEN", "CLOSED"].includes(project.status)) {
            return res.status(400).json({
                message: "You cannot delete a project that is in progress or completed."
            });
        }
        await Project.findByIdAndDelete(id);
        return res.status(200).json({
            message: "Project deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

const providerRejectProjectAPI = async (req, res) => {
    const session = await mongoose.startSession();
    try {
        const { id } = req.params;
        await session.withTransaction(async () => {
            // Check if project exists
            const project = await Project.findById(id).session(session);
            if (!project) {
                throw new Error("PROJECT_NOT_FOUND");
            }
            // Check project status
            if (project.status !== "IN_PROGRESS") {
                throw new Error("PROJECT_NOT_IN_PROGRESS");
            }
            // Check accepted offer
            const offer = await Offer.findOne({
                project: id,
                provider: req.id,
                status: "ACCEPTED"
            }).session(session);
            if (!offer) {
                throw new Error("ACCEPTED_OFFER_NOT_FOUND");
            }
            // Return project to OPEN
            project.status = "OPEN";
            await project.save({ session });
            // Return all offers to PENDING
            await Offer.updateMany(
                { project: id },
                { status: "PENDING" },
                { session }
            );
        });
        return res.status(200).json({
            message: "Project returned to OPEN and all offers are now PENDING"
        });
    } catch (error) {
        if (error.message === "PROJECT_NOT_FOUND") {
            return res.status(404).json({ message: "Project not found" });
        }
        if (error.message === "PROJECT_NOT_IN_PROGRESS") {
            return res.status(400).json({
                message: "Project is not in progress"
            });
        }
        if (error.message === "ACCEPTED_OFFER_NOT_FOUND") {
            return res.status(403).json({
                message: "You are not the accepted provider for this project"
            });
        }
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    } finally {
        await session.endSession();
    }
};
export { createProject, updateProjectAPI, updateProjectStatusAPI, deleteProjectAPI,providerRejectProjectAPI };