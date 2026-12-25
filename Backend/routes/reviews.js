
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import customerOnly from "../middleware/customerOnly.js";
import {createReviewAPI , getProviderReviewsAPI } from "../contlorar/reviews.js";

const router = express.Router();

router.post("/createReview", authMiddleware, customerOnly, createReviewAPI);
router.get("/getProviderReviews/:id", getProviderReviewsAPI);

export default router;