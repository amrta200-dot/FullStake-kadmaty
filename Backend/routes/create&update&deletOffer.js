import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import providerOnly from "../middleware/providerOnly.js";
import customerOnly from "../middleware/customerOnly.js";
import { createOfferAPI , updateOfferAPI , acceptOfferAPI,requestProjectCompletionAPI,respondToProjectCompletionAPI ,getProjectOffersforCustomerAPI , getProjectOffersforProviderAPI } from "../contlorar/create&update&deletOffer.js";
import {providerRejectProjectAPI} from "../contlorar/creat&update&deletprojects.js";

const router = express.Router();

router.post("/createOffer/:id", authMiddleware, providerOnly, createOfferAPI);
router.patch("/updateOffer/:id", authMiddleware, providerOnly, updateOfferAPI);
router.patch("/acceptOffer/:id", authMiddleware, customerOnly, acceptOfferAPI);
router.patch("/provider-reject/:id", authMiddleware, providerOnly, providerRejectProjectAPI);
router.patch( "/request-completion/:id", authMiddleware, providerOnly, requestProjectCompletionAPI);
router.patch( "/completion/:id", authMiddleware, customerOnly, respondToProjectCompletionAPI);
// Customer - Get all offers on his project
router.get("/offers/Customer/:id", authMiddleware, customerOnly, getProjectOffersforCustomerAPI);
// Provider - Get offers preview on a project
router.get("/offers/Provider/:id", authMiddleware, providerOnly, getProjectOffersforProviderAPI);

export default router;