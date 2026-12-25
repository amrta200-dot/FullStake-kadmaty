
import mongoose from "mongoose";

const serviceOrderSchema = new mongoose.Schema(
    {
        service: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Service",
            required: true,
        },
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Users",
            required: true,
        },
        provider: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Users",
            required: true,
        },
        price: {
            type: Number,
            required: true,
            min: 1,
        },
        duration: {
            type: Number,
            required: true,
            min: 1,
        },
        status: {
            type: String,
            enum: [
                "PENDING",
                "IN_PROGRESS",
                "REJECTED",
                "COMPLETION_REQUESTED",
                "REVISION_REQUESTED",
                "COMPLETED"
            ],
            default: "PENDING",
        },
        revisionNote: {
            type: String,
            trim: true,
            default: null,
            maxlength: 1000
        },
    },
    {
        timestamps: true,
    }
);

const ServiceOrder = mongoose.model("ServiceOrder", serviceOrderSchema);

export default ServiceOrder;
