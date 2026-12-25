import express from "express";
import { getProjectsAPI } from "../contlorar/getProjectsfillter.js";

const router = express.Router();

router.get("/projects", getProjectsAPI);

export default router;
