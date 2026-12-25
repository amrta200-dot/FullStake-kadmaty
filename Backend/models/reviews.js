
import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: true
    },
    provider: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: true
    },
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project",
        default: null
    },
    serviceOrder: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ServiceOrder",
        default: null
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        trim: true,
        maxlength: 100,
        default: null
    }
}, { timestamps: true });

// منع تقييم نفس المشروع أكثر من مرة
reviewSchema.index(
    { customer: 1, project: 1 },
    {
        unique: true,
        partialFilterExpression: { project: { $type: "objectId" } }
    }
);

// منع تقييم نفس طلب الخدمة أكثر من مرة
reviewSchema.index(
    { customer: 1, serviceOrder: 1 },
    {
        unique: true,
        partialFilterExpression: { serviceOrder: { $type: "objectId" } }
    }
);

const Review = mongoose.model("Review", reviewSchema);

export default Review;
