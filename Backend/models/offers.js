import mongoose from "mongoose";

const offerSchema = new mongoose.Schema(
    {
        // المشروع المقدم عليه العرض
        project: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            required: true,
        },
        // مقدم الخدمة صاحب العرض
        provider: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Users",
            required: true,
        },
        // السعر المقترح بالجنيه المصري
        price: {
            type: Number,
            required: true,
            min: 1,
            max: 10000000,
        },
        // مدة التنفيذ بالأيام
        duration: {
            type: Number,
            required: true,
            min: 1,
            max: 10000,
        },
        // رسالة إلى العميل
        message: {
            type: String,
            required: true,
            trim: true,
            maxlength: 1000,
        },
        status: {
            type: String,
            enum: ["PENDING", "ACCEPTED", "REJECTED"],
            default: "PENDING"
        },
    },
    {
        timestamps: true,
    }
);

const Offer = mongoose.model("Offer", offerSchema);

export default Offer;
