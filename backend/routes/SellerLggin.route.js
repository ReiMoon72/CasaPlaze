import { sellerCreationController } from "../controller/SellerLogin.controller.js";
import { rateLimiter } from "../middleware/ratelimiter.js";
import express from "express";

const router = express.Router();

router.post("/seller-login", rateLimiter, sellerCreationController);

export default router;