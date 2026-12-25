import User from "../models/users.js";

const getAdminDashboard = async (req, res) => {
    try {
        const admin = await User.findById(req.id).select( "firstName lastName email phone profileImage location role createdAt" );
        if (!admin) {
            return res.status(404).json({  message: "Admin not found" });
        }
        return res.status(200).json({ message: "Admin dashboard data fetched successfully", admin });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
};

export { getAdminDashboard };
