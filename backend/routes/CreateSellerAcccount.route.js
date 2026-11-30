import express from "express";
import { createSellerAccountForm } from "../controller/CreateSellerAccount.controller.js";
import { rateLimiter } from "../middleware/ratelimiter.js";
import { sellerAuthentication } from "../middleware/SellerAuthencitation.middleware.js";

const router = express.Router();

router.post(
  "/seller-form-creation",
  sellerAuthentication,
  rateLimiter,
  createSellerAccountForm,
);

export default router;
