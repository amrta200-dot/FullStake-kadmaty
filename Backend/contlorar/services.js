
import Service from "../models/services.js";
import User from "../models/users.js";

// Create Service
const createServiceAPI = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            specialization,
            price,
            duration,
            images
        } = req.body;
        if (!title || !description || !category || !specialization || !price || !duration) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }
        if (Number(price) <= 0 || Number(duration) <= 0) {
            return res.status(400).json({
                message: "Price and duration must be greater than zero"
            });
        }
        const service = await Service.create({
            provider: req.id,
            title,
            description,
            category,
            specialization,
            price,
            duration,
            images: req.images || []
        });
        return res.status(201).json({
            message: "Service created successfully",
            service
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};
// Get All Services
const getServicesAPI = async (req, res) => {
    try {
        const { category, specialization } = req.query;

        const filter = { isActive: true };

        if (category && category !== "الكل") {
            filter.category = category;
        }

        if (specialization) {
            filter.specialization = specialization;
        }

        const services = await Service.find(filter)
            .populate("provider", "firstName lastName profileImage location")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Services fetched successfully",
            count: services.length,
            services
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};
// Get Service Details
const getServiceDetailsAPI = async (req, res) => {
    try {
        const { id } = req.params;

        const service = await Service.findOne({
            _id: id,
            isActive: true
        }).populate(
            "provider",
            "firstName lastName profileImage location providerProfile"
        );

        if (!service) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        return res.status(200).json({
            message: "Service fetched successfully",
            service
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};
// Get My Services
const getMyServicesAPI = async (req, res) => {
    try {
        const services = await Service.find({
            provider: req.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "My services fetched successfully",
            count: services.length,
            services
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// Update Service
const updateServiceAPI = async (req, res) => {
    try {
        const { id } = req.params;

        const service = await Service.findById(id);

        if (!service) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        if (service.provider.toString() !== req.id.toString()) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        const allowedFields = [
            "title",
            "description",
            "category",
            "specialization",
            "price",
            "duration",
            "images"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                service[field] = req.body[field];
            }
        });

        await service.save();

        return res.status(200).json({
            message: "Service updated successfully",
            service
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// Delete Service
const deleteServiceAPI = async (req, res) => {
    try {
        const { id } = req.params;

        const service = await Service.findById(id);

        if (!service) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        if (service.provider.toString() !== req.id.toString()) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        await Service.findByIdAndDelete(id);

        return res.status(200).json({
            message: "Service deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

export {
    createServiceAPI,
    getServicesAPI,
    getServiceDetailsAPI,
    getMyServicesAPI,
    updateServiceAPI,
    deleteServiceAPI
};
