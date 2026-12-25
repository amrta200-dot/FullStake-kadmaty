import User from "../models/users.js";

const getMyProfile = async (req, res) => {
    try {
        const user = await User.findById(req.id);
        console.log("id:", req.id);
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        return res.status(200).json({
            message: "Profile fetched successfully",
            user
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error"
        });
    }
};

export { getMyProfile };