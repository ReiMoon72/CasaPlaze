import express from "express";
import { createSellerAccountForm } from "../controller/CreateSellerAccount.controller.js";
import { rateLimiter } from "../middleware/ratelimiter.js";

const router = express.Router();

router.post("/seller-form-creation", rateLimiter, createSellerAccountForm);

export default router;
