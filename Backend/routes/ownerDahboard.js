import express from "express";

import { getOwnerDashboard } from "../contlorar/ownerDashboadr.js";

import authMiddleware from "../middleware/authMiddleware.js";
import ownerOnly from "../middleware/ownerOnly.js";

const router = express.Router();

router.get("/owner/dashboard", authMiddleware,ownerOnly,getOwnerDashboard);

export default router;