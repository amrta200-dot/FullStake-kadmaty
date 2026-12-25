import mongoose from "mongoose";
import Project from "../models/projects.js";
import Offer from "../models/offers.js";

const createOfferAPI = async (req, res) => {
    try {
        const { price, duration, message } = req.body;
        const { id } = req.params;
        // Check required fields
        if (!price || !duration || !message?.trim()) {
            return res.status(400).json({
                message: "Price, duration and message are required"
            });
        }
        if (Number(price) <= 0 || Number(duration) <= 0) {
            return res.status(400).json({
                message: "Price and duration must be greater than zero"
            });
        }
        // Check if project exists
        const project = await Project.findById(id);
        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }
        // Check project status
        if (project.status !== "OPEN") {
            return res.status(400).json({
                message: "This project is not accepting offers"
            });
        }
        // Check if provider already submitted an offer
        const existingOffer = await Offer.findOne({ project: id, provider: req.id });
        if (existingOffer) {
            return res.status(400).json({
                message: "You have already submitted an offer for this project"
            });
        }
        // Create offer
        const offer = await Offer.create({
            project: id,
            provider: req.id,
            price: Number(price),
            duration: Number(duration),
            message
        });
        return res.status(201).json({
            message: "Offer created successfully",
            offer
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};
const updateOfferAPI = async (req, res) => {
    try {
        const { price, duration, message } = req.body;
        const { id } = req.params;
        // Check required fields
        if (!price || !duration || !message?.trim()) {
            return res.status(400).json({
                message: "Price, duration and message are required"
            });
        }
        if (Number(price) <= 0 || Number(duration) <= 0) {
            return res.status(400).json({
                message: "Price and duration must be greater than zero"
            });
        }
        // Find offer
        const offer = await Offer.findById(id);
        if (!offer) {
            return res.status(404).json({
                message: "Offer not found"
            });
        }
        // Check offer owner
        if (offer.provider.toString() !== req.id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to update this offer"
            });
        }
        // Check project status
        const project = await Project.findById(offer.project);
        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }
        if (project.status !== "OPEN") {
            return res.status(400).json({
                message: "You cannot update an offer for a project that is not open"
            });
        }
        // Update offer
        offer.price = Number(price);
        offer.duration = Number(duration);
        offer.message = message;
        await offer.save();
        return res.status(200).json({
            message: "Offer updated successfully",
            offer
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


//  دي مهمة لما صاحب المشروع يقبل عرض جالة
// Transaction : مجموعة عمليات بتحصل كلها مع بعض في ال Database
const acceptOfferAPI = async (req, res) => {
    const session = await mongoose.startSession();
    try {
        const { id } = req.params;
        let acceptedOffer;
        await session.withTransaction(async () => {
            // Find offer
            const offer = await Offer.findById(id).session(session);
            if (!offer) {
                throw new Error("OFFER_NOT_FOUND");
            }
            // Find project
            const project = await Project.findById(offer.project).session(session);
            if (!project) {
                throw new Error("PROJECT_NOT_FOUND");
            }
            // Check project owner
            if (project.customer.toString() !== req.id.toString()) {
                throw new Error("ACCESS_DENIED");
            }
            // Check project status
            if (project.status !== "OPEN") {
                throw new Error("PROJECT_NOT_OPEN");
            }
            // Check offer status
            if (offer.status !== "PENDING") {
                throw new Error("OFFER_NOT_PENDING");
            }
            // Change project status
            project.status = "IN_PROGRESS";
            await project.save({ session });
            // Reject all other offers
            await Offer.updateMany(
                {
                    project: project._id,
                    _id: { $ne: offer._id }
                },
                {
                    status: "REJECTED"
                },
                { session }
            );
            // Accept selected offer
            offer.status = "ACCEPTED";
            await offer.save({ session });
            acceptedOffer = offer;
        });
        return res.status(200).json({
            message: "Offer accepted successfully",
            offer: acceptedOffer
        });
    } catch (error) {
        if (error.message === "OFFER_NOT_FOUND") {
            return res.status(404).json({ message: "Offer not found" });
        }
        if (error.message === "PROJECT_NOT_FOUND") {
            return res.status(404).json({ message: "Project not found" });
        }
        if (error.message === "ACCESS_DENIED") {
            return res.status(403).json({
                message: "Access denied. You are not the project owner."
            });
        }
        if (error.message === "PROJECT_NOT_OPEN") {
            return res.status(400).json({
                message: "This project is not open"
            });
        }
        if (error.message === "OFFER_NOT_PENDING") {
            return res.status(400).json({
                message: "This offer is not pending"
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

const requestProjectCompletionAPI = async (req, res) => {
    try {
        const { id } = req.params;
        // Check if project exists
        const project = await Project.findById(id);
        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }
        // Check project status
        if (project.status !== "IN_PROGRESS") {
            return res.status(400).json({
                message: "Project is not in progress"
            });
        }
        // Check if provider has the accepted offer
        const offer = await Offer.findOne({
            project: id,
            provider: req.id,
            status: "ACCEPTED"
        });
        if (!offer) {
            return res.status(403).json({
                message: "You are not the accepted provider for this project"
            });
        }
        // Request project completion
        project.status = "COMPLETION_REQUESTED";
        await project.save();
        return res.status(200).json({
            message: "Project completion requested successfully",
            project
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};
const respondToProjectCompletionAPI = async (req, res) => {
    try {
        const { id } = req.params;
        const { decision } = req.body;
        // Check decision
        if (!["ACCEPT", "REJECT"].includes(decision)) {
            return res.status(400).json({
                message: "Invalid decision. Use ACCEPT or REJECT"
            });
        }
        // Check if project exists
        const project = await Project.findById(id);
        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }
        // Check project owner
        if (project.customer.toString() !== req.id.toString()) {
            return res.status(403).json({
                message: "Access denied. You are not the project owner."
            });
        }
        // Check project status
        if (project.status !== "COMPLETION_REQUESTED") {
            return res.status(400).json({
                message: "There is no pending completion request"
            });
        }
        // Accept or reject completion request
        if (decision === "ACCEPT") {
            project.status = "COMPLETED";
        } else {
            project.status = "IN_PROGRESS";
        }
        await project.save();
        return res.status(200).json({
            message: decision === "ACCEPT" ? "Project completed successfully" : "Project completion request rejected",
            project
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

const getProjectOffersforCustomerAPI = async (req, res) => {
    try {
        const { id } = req.params;
        // Check if project exists
        const project = await Project.findById(id);
        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }
        // Check project owner
        if (project.customer.toString() !== req.id.toString()) {
            return res.status(403).json({
                message: "Access denied. You are not the project owner."
            });
        }
        // Get all project offers
        const offers = await Offer.find({ project: id })
            .populate("provider", "firstName lastName profileImage")
            .sort({ createdAt: -1 });
        return res.status(200).json({
            message: "Project offers fetched successfully",
            count: offers.length,
            offers
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};
const getProjectOffersforProviderAPI = async (req, res) => {
    try {
        const { id } = req.params;
        // Check if project exists
        const project = await Project.findById(id);
        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }
        // Get pending offers
        const offers = await Offer.find({
            project: id
        })
            .populate("provider", "firstName lastName profileImage")
            .select("provider price duration message status createdAt")
            .sort({ createdAt: -1 });
        // Create message preview
        const offersPreview = offers.map((offer) => ({
            _id: offer._id,
            provider: offer.provider,
            price: offer.price,
            duration: offer.duration,
            messagePreview: offer.message.slice(0, 40),
            createdAt: offer.createdAt
        }));
        return res.status(200).json({
            message: "Project offers fetched successfully",
            count: offersPreview.length,
            offers: offersPreview
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

export { createOfferAPI, updateOfferAPI, acceptOfferAPI, requestProjectCompletionAPI, respondToProjectCompletionAPI, getProjectOffersforCustomerAPI, getProjectOffersforProviderAPI };