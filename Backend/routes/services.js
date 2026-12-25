
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import providerOnly from "../middleware/providerOnly.js";
import { createServiceAPI, getServicesAPI, getServiceDetailsAPI, getMyServicesAPI,  updateServiceAPI,  deleteServiceAPI} from "../contlorar/services.js";
import cloudinaryUpload from "../middleware/cloudinaryUpload.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/getallservices", getServicesAPI);
router.get("/my-services", authMiddleware, providerOnly, getMyServicesAPI);
router.get("/getServiceDetails/:id", getServiceDetailsAPI);

router.post("/createService", authMiddleware,upload.array("images", 5),cloudinaryUpload,providerOnly, createServiceAPI);
router.patch("/updateService/:id", authMiddleware, providerOnly, updateServiceAPI);
router.delete("/deleteService/:id", authMiddleware, providerOnly, deleteServiceAPI);

export default router;
