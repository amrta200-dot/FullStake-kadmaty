
import express from "express";
import { createProject ,updateProjectAPI ,updateProjectStatusAPI ,deleteProjectAPI } from "../contlorar/creat&update&deletprojects.js"
import authMiddleware from "../middleware/authMiddleware.js";
import customerOnly from "../middleware/customerOnly.js";
import cloudinaryUpload from "../middleware/cloudinaryUpload.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/creatproject", authMiddleware,upload.array("images", 5),cloudinaryUpload, customerOnly, createProject);
router.patch("/updateProject/:id", authMiddleware, customerOnly, updateProjectAPI);
router.patch("/updateProject/:id/status", authMiddleware, customerOnly, updateProjectStatusAPI);
router.delete("/deleteProject/:id", authMiddleware, customerOnly, deleteProjectAPI);


export default router;
