import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { randomInt } from "crypto";
import User from "../models/users.js";
import sendEmail from "../utils/sendEmail.js";
import dotenv from "dotenv";
dotenv.config();

// Generate 6 digit code
const generateCode = () => {
    return randomInt(100000, 1000000).toString();
};

// Generate JWT
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });
};


const registerAPI = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
            phone,
            accountType,
            location,
            providerProfile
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

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match"
            });
        }

        const allowedTypes = ["CUSTOMER", "PROVIDER"];
        const selectedType = accountType || "CUSTOMER";

        if (!allowedTypes.includes(selectedType)) {
            return res.status(400).json({
                message: "Invalid account type"
            });
        }

        // Provider validation
        if (
            selectedType === "PROVIDER" &&
            (
                !providerProfile ||
                !providerProfile.category ||
                !providerProfile.specialization
            )
        ) {
            return res.status(400).json({
                message: "Provider profile data is required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const verificationCode = generateCode();

        const user = await User.create({
            firstName,
            lastName,
            email: normalizedEmail,
            password: hashedPassword,
            phone,
            accountType: selectedType,
            role: "USER",
            location,
            ...(selectedType === "PROVIDER" && {
                providerProfile
            }),
            isEmailVerified: false,
            verificationCode,
            verificationCodeExpires: new Date(
                Date.now() + 10 * 60 * 1000
            )
        });

        try {
            await sendEmail(
                normalizedEmail,
                "Verify Your Email",
                verificationCode
            );
        } catch (emailError) {
            console.log("EMAIL ERROR:", emailError);

            await User.findByIdAndDelete(user._id);

            return res.status(500).json({
                message: "Failed to send verification email",
                error: emailError.message,
                code: emailError.code
            });
        }

        return res.status(201).json({
            message: "Account created. Verification code sent to your email.",
            email: normalizedEmail
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};


const vritfycodeAPI = async (req, res) => {
    try {
        const { email, code, purpose } = req.body;

        if (!email || !code || !purpose) {
            return res.status(400).json({
                message: "Email, code and purpose are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Verify registration email
        if (purpose === "REGISTER") {
            const user = await User.findOne({
                email: normalizedEmail
            });

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            if (user.isEmailVerified) {
                return res.status(400).json({
                    message: "Email already verified"
                });
            }

            if (
                user.verificationCode !== code ||
                !user.verificationCodeExpires ||
                user.verificationCodeExpires < new Date()
            ) {
                return res.status(400).json({
                    message: "Invalid or expired code"
                });
            }

            user.isEmailVerified = true;
            user.verificationCode = null;
            user.verificationCodeExpires = null;

            await user.save();

            const token = generateToken(user._id, user.role);

            return res.status(200).json({
                message: "Email verified successfully",
                token,
                user: {
                    id: user._id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    role: user.role,
                    accountType: user.accountType
                }
            });
        }

        // Verify forgot password code
        if (purpose === "FORGOT_PASSWORD") {
            const user = await User.findOne({
                email: normalizedEmail
            });

            if (
                !user ||
                user.resetCode !== code ||
                !user.resetCodeExpires ||
                user.resetCodeExpires < new Date()
            ) {
                return res.status(400).json({
                    message: "Invalid or expired code"
                });
            }

            user.resetCode = null;
            user.resetCodeExpires = null;

            await user.save();

            const resetToken = jwt.sign(
                {
                    id: user._id,
                    purpose: "PASSWORD_RESET"
                },
                process.env.JWT_SECRET,
                { expiresIn: "10m" }
            );

            return res.status(200).json({
                message: "Code verified successfully",
                resetToken
            });
        }

        return res.status(400).json({
            message: "Invalid verification purpose"
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};

const loginAPI = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        if (!user.isEmailVerified) {
            return res.status(403).json({
                message: "Please verify your email first"
            });
        }

        if (!user.isActive) {
            return res.status(403).json({
                message: "Your account is disabled"
            });
        }

        const token = generateToken(user._id, user.role);

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
                accountType: user.accountType
            }
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};

const forgetpasswordAPI = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.status(404).json({
                message: "Email not found"
            });
        }

        if (!user.isEmailVerified) {
            return res.status(403).json({
                message: "Please verify your email first"
            });
        }

        const resetCode = generateCode();

        user.resetCode = resetCode;
        user.resetCodeExpires = new Date(
            Date.now() + 10 * 60 * 1000
        );

        await user.save();

        await sendEmail(
            user.email,
            "Taskora - Password Reset",
            resetCode
        );

        return res.status(200).json({
            message: "Verification code sent to your email",
            email: user.email
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to send reset code"
        });
    }
};

const forgotpasswordchangepasswordAPI = async (req, res) => {
    try {
        const { resetToken, password, confirmPassword } = req.body;

        if (!resetToken || !password || !confirmPassword) {
            return res.status(400).json({
                message: "Please fill in all fields"
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        let decoded;

        try {
            decoded = jwt.verify(
                resetToken,
                process.env.JWT_SECRET
            );
        } catch {
            return res.status(401).json({
                message: "Invalid or expired reset token"
            });
        }

        if (decoded.purpose !== "PASSWORD_RESET") {
            return res.status(401).json({
                message: "Invalid reset token"
            });
        }

        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        user.password = hashedPassword;

        await user.save();

        return res.status(200).json({
            message: "Password changed successfully. Please login."
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};

const updateProfileImageAPI = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload an image"
            });
        }
        const user = await User.findByIdAndUpdate(
            req.id,
            { profileImage: req.file.url },
            { new: true }
        ).select("-password");
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        return res.status(200).json({
            message: "Profile image updated successfully",
            profileImage: user.profileImage
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error"
        });
    }
};

export { registerAPI, vritfycodeAPI, loginAPI, forgetpasswordAPI, forgotpasswordchangepasswordAPI , updateProfileImageAPI };