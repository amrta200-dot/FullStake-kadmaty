

import User from "../models/users.js";
import bcrypt from "bcrypt";

const createAdmin = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
            phone,
            location
        } = req.body;

        // Check required fields
        if (
            !firstName ||
            !lastName ||
            !email ||
            !password ||
            !confirmPassword ||
            !location?.country ||
            !location?.city
        ) {
            return res.status(400).json({
                message: "Please fill in all required fields"
            });
        }

        // Check password confirmation
        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match"
            });
        }

        // Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // Check if email already exists
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create Admin
        const admin = await User.create({
            firstName,
            lastName,
            email: normalizedEmail,
            password: hashedPassword,
            phone,
            location,
            role: "ADMIN",
            accountType: "CUSTOMER",
            isActive: true,
            isEmailVerified: true
        });

        return res.status(201).json({
            message: "Admin created successfully",
            admin: {
                id: admin._id,
                firstName: admin.firstName,
                lastName: admin.lastName,
                email: admin.email,
                phone: admin.phone,
                location: admin.location,
                role: admin.role,
                isActive: admin.isActive,
                createdAt: admin.createdAt
            }
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};

const getAllAdmins = async (req, res) => {
    try {
        const admins = await User.find({
            role: "ADMIN"
        }).select(
            "firstName lastName email phone profileImage location role isActive createdAt"
        );
        return res.status(200).json({
            message: "Admins fetched successfully",
            count: admins.length,
            admins
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Server error"
        });
    }
};
const deleteAdmin = async (req, res) => {
    try {
        const { adminId } = req.params;
        const admin = await User.findOne({
            _id: adminId,
            role: "ADMIN"
        });
        if (!admin) {
            return res.status(404).json({
                message: "Admin not found"
            });
        }
        await User.findByIdAndDelete(adminId);
        return res.status(200).json({
            message: "Admin deleted successfully"
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Server error"
        });
    }
};

export {createAdmin , getAllAdmins ,deleteAdmin };