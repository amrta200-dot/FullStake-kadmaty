import express from "express";
import {registerAPI,vritfycodeAPI,loginAPI,forgetpasswordAPI,forgotpasswordchangepasswordAPI, updateProfileImageAPI} from "../contlorar/auth.js"
import dotenv from "dotenv";
import authMiddleware from "../middleware/authMiddleware.js";
import cloudinaryUpload from "../middleware/cloudinaryUpload.js";
import upload from "../middleware/upload.js";
dotenv.config();

const router = express.Router();


router.post("/register", upload.array("images"), cloudinaryUpload, registerAPI );

router.post("/verify-code",vritfycodeAPI);

router.post("/login", loginAPI);

router.post("/forgot-password",forgetpasswordAPI);


router.post("/forgot-password/change-password",forgotpasswordchangepasswordAPI);

router.patch( "/profile-image", authMiddleware, upload.single("image"), cloudinaryUpload, updateProfileImageAPI)

export default router;
