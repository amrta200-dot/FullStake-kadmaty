import User from "../models/users.js";

const getOwnerDashboard = async (req, res) => {
    try {
        const owner = await User.findById(req.id).select(
            "firstName lastName email phone profileImage location role createdAt"
        );
        return res.status(200).json({
            message: "Owner dashboard data fetched successfully",
            owner
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error"
        });
    }
};

export { getOwnerDashboard };