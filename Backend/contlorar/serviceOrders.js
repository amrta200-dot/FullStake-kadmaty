
import Service from "../models/services.js";
import ServiceOrder from "../models/serviceOrders.js";

// Create Service Order
const createServiceOrderAPI = async (req, res) => {
    try {
        const { serviceId } = req.body;
        if (!serviceId) {
            return res.status(400).json({
                message: "Service ID is required"
            });
        }
        const service = await Service.findOne({
            _id: serviceId,
            isActive: true
        });
        if (!service) {
            return res.status(404).json({
                message: "Service not found or inactive"
            });
        }
        if (service.provider.toString() === req.id.toString()) {
            return res.status(400).json({
                message: "You cannot order your own service"
            });
        }
        const order = await ServiceOrder.create({
            service: service._id,
            customer: req.id,
            provider: service.provider,
            price: service.price,
            duration: service.duration
        });

        return res.status(201).json({
            message: "Service order created successfully",
            order
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// Customer: Get My Orders
const getMyServiceOrdersAPI = async (req, res) => {
    try {
        const orders = await ServiceOrder.find({
            customer: req.id
        })
            .populate("service", "title description images")
            .populate("provider", "firstName lastName profileImage")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Orders fetched successfully",
            count: orders.length,
            orders
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// Provider: Get Incoming Orders
const getIncomingServiceOrdersAPI = async (req, res) => {
    try {
        const orders = await ServiceOrder.find({
            provider: req.id
        })
            .populate("service", "title description images")
            .populate("customer", "firstName lastName profileImage")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Incoming orders fetched successfully",
            count: orders.length,
            orders
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// Get Order Details
const getServiceOrderDetailsAPI = async (req, res) => {
    try {
        const { id } = req.params;

        const order = await ServiceOrder.findById(id)
            .populate("service")
            .populate("customer", "firstName lastName profileImage")
            .populate("provider", "firstName lastName profileImage");

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (
            order.customer._id.toString() !== req.id.toString() &&
            order.provider._id.toString() !== req.id.toString()
        ) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        return res.status(200).json({
            message: "Order fetched successfully",
            order
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// Provider: Accept Order
const acceptServiceOrderAPI = async (req, res) => {
    try {
        const { id } = req.params;

        const order = await ServiceOrder.findById(id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (order.provider.toString() !== req.id.toString()) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        if (order.status !== "PENDING") {
            return res.status(400).json({
                message: "Order cannot be accepted"
            });
        }

        order.status = "IN_PROGRESS";
        await order.save();

        return res.status(200).json({
            message: "Order accepted successfully",
            order
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// Provider: Reject Order
const rejectServiceOrderAPI = async (req, res) => {
    try {
        const { id } = req.params;

        const order = await ServiceOrder.findById(id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (order.provider.toString() !== req.id.toString()) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        if (order.status !== "PENDING") {
            return res.status(400).json({
                message: "Order cannot be rejected"
            });
        }

        order.status = "REJECTED";
        await order.save();

        return res.status(200).json({
            message: "Order rejected successfully",
            order
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// Provider: Submit Completed Work
const submitServiceOrderAPI = async (req, res) => {
    try {
        const { id } = req.params;

        const order = await ServiceOrder.findById(id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (order.provider.toString() !== req.id.toString()) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        if (
            order.status !== "IN_PROGRESS" &&
            order.status !== "REVISION_REQUESTED"
        ) {
            return res.status(400).json({
                message: "Order cannot be submitted"
            });
        }

        order.status = "COMPLETION_REQUESTED";
        order.revisionNote = null;

        await order.save();

        return res.status(200).json({
            message: "Work submitted successfully",
            order
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// Customer: Accept Completed Work
const completeServiceOrderAPI = async (req, res) => {
    try {
        const { id } = req.params;

        const order = await ServiceOrder.findById(id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (order.customer.toString() !== req.id.toString()) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        if (order.status !== "COMPLETION_REQUESTED") {
            return res.status(400).json({
                message: "Order is not waiting for completion approval"
            });
        }

        order.status = "COMPLETED";
        await order.save();

        return res.status(200).json({
            message: "Service order completed successfully",
            order
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// Customer: Request Revision
const requestServiceRevisionAPI = async (req, res) => {
    try {
        const { id } = req.params;
        const { revisionNote } = req.body;

        if (!revisionNote || !revisionNote.trim()) {
            return res.status(400).json({
                message: "Revision note is required"
            });
        }

        const order = await ServiceOrder.findById(id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (order.customer.toString() !== req.id.toString()) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        if (order.status !== "COMPLETION_REQUESTED") {
            return res.status(400).json({
                message: "Revision cannot be requested"
            });
        }

        order.status = "REVISION_REQUESTED";
        order.revisionNote = revisionNote.trim();

        await order.save();

        return res.status(200).json({
            message: "Revision requested successfully",
            order
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

export {
    createServiceOrderAPI,
    getMyServiceOrdersAPI,
    getIncomingServiceOrdersAPI,
    getServiceOrderDetailsAPI,
    acceptServiceOrderAPI,
    rejectServiceOrderAPI,
    submitServiceOrderAPI,
    completeServiceOrderAPI,
    requestServiceRevisionAPI
};
