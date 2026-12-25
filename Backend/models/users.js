import mongoose from "mongoose";
import providerProfile from "./providerProfile.js";

const userSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
            trim: true,
        },
        lastName: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
            select: false,
        },
        phone: {
            type: String,
            default: null,
        },
        role: {
            type: String,
            enum: ["OWNER", "ADMIN", "USER"],
            default: "USER",
        },
        accountType: {
            type: String,
            enum: ["CUSTOMER", "PROVIDER"],
            default: "CUSTOMER",
        },
        location: {
            country: {
                type: String,
                required: true,
                trim: true,
            },
            city: {
                type: String,
                required: true,
                trim: true,
            },
        },
        providerProfile: {
            type: providerProfile,
            default: undefined,
        },
        profileImage: {
            type: String,
            default: null,
        },
        //  علشان المستخدم يقدر يغير صورتة وتتمسح من Cludainery
        profileImagePublicId: {
            type: String,
            default: null,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        isEmailVerified: {
            type: Boolean,
            default: false
        },
        verificationCode: {
            type: String,
            default: null
        },
        verificationCodeExpires: {
            type: Date,
            default: null
        },
        resetCode: {
            type: String,
            default: null
        },
        resetCodeExpires: {
            type: Date,
            default: null
        },
    },
    {
        timestamps: true,
    }
);
// حذف الحساب تلقائي بعد أنتهاء مدة صالحية الكو  المتغير
userSchema.index(
    { verificationCodeExpires: 1 },
    {
        expireAfterSeconds: 0,
        partialFilterExpression: { isEmailVerified: false }
    }
)


const Users = mongoose.model("Users", userSchema);

export default Users;
