
import User from "../models/users.js";

const customerOnly = async (req, res, next) => {
    try {
        const user = await User.findById(req.id).select("accountType isActive");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        if (!user.isActive) {
            return res.status(403).json({ message: "Account is inactive" });
        }
        if (user.accountType !== "CUSTOMER") {
            return res.status(403).json({
                message: "Access denied. Customer only."
            });
        }
        next();
    } catch (error) {
        return res.status(500).json({
            message: "Server error"
        });
    }
};

export default customerOnly;
