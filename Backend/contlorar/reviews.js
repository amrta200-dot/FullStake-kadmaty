
import Review from "../models/reviews.js";
import Project from "../models/projects.js";
import ServiceOrder from "../models/serviceOrders.js";
import User from "../models/users.js";
import Offer from "../models/offers.js";

const createReviewAPI = async (req, res) => {
    try {
        const { projectId, serviceOrderId, rating, comment } = req.body;

        // لازم يكون فيه مشروع أو طلب خدمة واحد فقط
        if ((!projectId && !serviceOrderId) || (projectId && serviceOrderId)) {
            return res.status(400).json({
                message: "You must provide either projectId or serviceOrderId"
            });
        }

        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            return res.status(400).json({
                message: "Rating must be an integer between 1 and 5"
            });
        }

        let providerId;

        if (projectId) {
            const project = await Project.findById(projectId);

            if (!project) {
                return res.status(404).json({ message: "Project not found" });
            }

            if (project.customer.toString() !== req.id.toString()) {
                return res.status(403).json({ message: "Access denied" });
            }

            if (project.status !== "COMPLETED") {
                return res.status(400).json({
                    message: "You can only review completed projects"
                });
            }

            // هنحتاج نحدد مقدم الخدمة من العرض المقبول
            const acceptedOffer = await Offer.findOne({
                project: projectId,
                status: "ACCEPTED"
            });

            if (!acceptedOffer) {
                return res.status(400).json({
                    message: "Accepted offer not found"
                });
            }

            providerId = acceptedOffer.provider;
        } else {
            const order = await ServiceOrder.findById(serviceOrderId);

            if (!order) {
                return res.status(404).json({ message: "Service order not found" });
            }

            if (order.customer.toString() !== req.id.toString()) {
                return res.status(403).json({ message: "Access denied" });
            }

            if (order.status !== "COMPLETED") {
                return res.status(400).json({
                    message: "You can only review completed service orders"
                });
            }

            providerId = order.provider;
        }

        const provider = await User.findOne({
            _id: providerId,
            accountType: "PROVIDER"
        });

        if (!provider) {
            return res.status(404).json({ message: "Provider not found" });
        }

        const review = await Review.create({
            customer: req.id,
            provider: providerId,
            project: projectId || null,
            serviceOrder: serviceOrderId || null,
            rating,
            comment
        });

        return res.status(201).json({
            message: "Review created successfully",
            review
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "You have already reviewed this order"
            });
        }

        return res.status(500).json({ message: "Server error" });
    }
};


const getProviderReviewsAPI = async (req, res) => {
    try {
        const { id } = req.params;
        const provider = await User.findOne({
            _id: id,
            accountType: "PROVIDER",
            isActive: true,
            isEmailVerified: true
        }).select("_id firstName lastName profileImage");
        if (!provider) {
            return res.status(404).json({
                message: "Provider not found"
            });
        }
        const reviews = await Review.find({
            provider: id
        })
        .populate("customer", "firstName lastName profileImage")
        .sort({ createdAt: -1 });
        const totalReviews = reviews.length;
        const averageRating = totalReviews > 0 ? reviews.reduce((total, review) => total + review.rating, 0) / totalReviews : 0;
        return res.status(200).json({
            message: "Provider reviews fetched successfully",
            provider,
            totalReviews,
            averageRating: Number(averageRating.toFixed(1)),
            reviews
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error"
        });
    }
};

export { createReviewAPI , getProviderReviewsAPI };
