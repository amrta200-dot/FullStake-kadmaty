import mongoose from "mongoose";

const providerProfileSchema = new mongoose.Schema(
    {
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
        bio: {
            type: String,
            trim: true,
            maxlength: 1000,
            default: null,
        },
        experienceYears: {
            type: Number,
            min: 0,
            default: 0,
        },
        serviceMethod: {
            type: String,
            enum: ["ONLINE", "ONSITE", "BOTH"],
            default: "ONSITE",
        },
        serviceArea: {
            type: String,
            trim: true,
            default: null,
        },
    },
    { _id: false }
);

export default providerProfileSchema;