
import express from "express";

import { createAdmin ,getAllAdmins ,deleteAdmin } from "../contlorar/creat&get&deletAdmin.js";

import authMiddleware from "../middleware/authMiddleware.js";
import ownerOnly from "../middleware/ownerOnly.js";
import adminOnly from "../middleware/adminOnly.js";

const router = express.Router();

router.post("/owner/admins", authMiddleware,ownerOnly,createAdmin);
router.get("/owner/admins", authMiddleware, ownerOnly, getAllAdmins);
router.delete("/owner/admins/:adminId", authMiddleware, ownerOnly, deleteAdmin);

export default router;