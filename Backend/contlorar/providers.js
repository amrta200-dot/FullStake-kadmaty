

import mongoose from "mongoose";
import User from "../models/users.js";

const getProvidersAPI = async (req, res) => {
    try {
        const { category } = req.query;
        const filter = { accountType: "PROVIDER",  isActive: true,  isEmailVerified: true };
        if (category && category !== "الكل") {
            filter["providerProfile.category"] = category;
        }
        const providers = await User.find(filter);
        return res.status(200).json({
            message: "Providers fetched successfully",
            count: providers.length,
            providers
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error"
        });
    }
};

const getProviderProfileAPI = async (req, res) => {
    try {
        const { id } = req.params;

        const provider = await User.findOne({
            _id: id,
            accountType: "PROVIDER",
            isActive: true,
            isEmailVerified: true
        }).select(
            "firstName lastName profileImage location providerProfile"
        );
        if (!provider) {
            return res.status(404).json({
                message: "Provider not found"
            });
        }
        return res.status(200).json({
            message: "Provider profile fetched successfully",
            provider
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error"
        });
    }
};

export { getProvidersAPI , getProviderProfileAPI};
