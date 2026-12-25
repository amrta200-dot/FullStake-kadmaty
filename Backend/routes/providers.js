
import express from "express";
import { getProvidersAPI , getProviderProfileAPI} from "../contlorar/providers.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();


router.get("/providers", getProvidersAPI);
router.get("/provider/:id", authMiddleware, getProviderProfileAPI);
export default router;
