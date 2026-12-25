
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
        // العميل صاحب المشروع
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Users",
            required: true,
        },
        // عنوان المشروع
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
        },
        // الوصف التفصيلي
        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: 5000,
        },
        // القسم والتخصص
        category: {
            type: String,
            required: true,
            trim: true
        },
        specialization: {
            type: String,
            required: true,
            trim: true
        },
        // الميزانية بالجنيه المصري
        budget: {
            type: Number,
            required: true,
            min: 1,
            max: 100000000,
        },
        // المدة بالأيام
        duration: {
            type: Number,
            required: true,
            min: 1,
            max: 1000000,
        },
        // موقع تنفيذ المشروع (اختياري)
        workLocation: {
            type: String,
            trim: true,
            default: null,
        },
        // صور المشروع (اختياري)
        images: {
            type: [String],
            default: [],
        },
        // حالة المشروع
        status: {
            type: String,
            enum: [ "OPEN","IN_PROGRESS","COMPLETION_REQUESTED","COMPLETED","CLOSED" ],
            default: "OPEN"
        },
    },
    {
        timestamps: true,
    }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
