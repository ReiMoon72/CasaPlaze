import { postControllerApplicant } from "../controller/ApplicantPost.controller.js";
import { rateLimiter } from "../middleware/ratelimiter.js";
import express from "express";

const router = express.Router();

router.post("/apply-form", rateLimiter, postControllerApplicant);

export default router;
