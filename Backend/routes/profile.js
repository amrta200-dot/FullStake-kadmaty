import express from "express";
import { getMyProfile } from "../contlorar/profile.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/profile/me", authMiddleware, getMyProfile);

export default router;