import { changeControllerStatusApplicant } from "../controller/ChangeStatus.controller.js";
import { rateLimiter } from "../middleware/ratelimiter.js";
import express from "express";

const router = express.Router();

router.get("/app")

router.patch(
  "/applicant-preview/:id/status",
  rateLimiter,
  changeControllerStatusApplicant,
);

export default router;
