import express from "express";

import { getAdminDashboard } from "../contlorar/adminDashboard.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminOnly.js";

const router = express.Router();

router.get("/admin/dashboard", authMiddleware, adminOnly ,getAdminDashboard);

export default router;