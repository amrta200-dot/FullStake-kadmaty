
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import customerOnly from "../middleware/customerOnly.js";
import providerOnly from "../middleware/providerOnly.js";

import {
    createServiceOrderAPI,
    getMyServiceOrdersAPI,
    getIncomingServiceOrdersAPI,
    getServiceOrderDetailsAPI,
    acceptServiceOrderAPI,
    rejectServiceOrderAPI,
    submitServiceOrderAPI,
    completeServiceOrderAPI,
    requestServiceRevisionAPI
} from "../contlorar/serviceOrders.js";

const router = express.Router();

// Customer
router.post("/createServiceOrder", authMiddleware, customerOnly, createServiceOrderAPI);
router.get("/my-orders", authMiddleware, customerOnly, getMyServiceOrdersAPI);
router.patch("/complete/:id", authMiddleware, customerOnly, completeServiceOrderAPI);
router.patch("/request-revision/:id", authMiddleware, customerOnly, requestServiceRevisionAPI);

// Provider
router.get("/incoming", authMiddleware, providerOnly, getIncomingServiceOrdersAPI);
router.patch("/accept/:id", authMiddleware, providerOnly, acceptServiceOrderAPI);
router.patch("/reject/:id", authMiddleware, providerOnly, rejectServiceOrderAPI);
router.patch("/submit/:id", authMiddleware, providerOnly, submitServiceOrderAPI);

// Both
router.get("/getServiceOrderDetails/:id", authMiddleware, getServiceOrderDetailsAPI);

export default router;
