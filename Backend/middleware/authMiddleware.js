
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import Users from "../models/users.js";

dotenv.config();

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await Users.findById(decoded.id).select("role isActive isEmailVerified");
        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }
        if (!user.isActive) {
            return res.status(403).json({
                message: "Account is disabled"
            });
        }
        req.id = user._id;
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

export default authMiddleware;
