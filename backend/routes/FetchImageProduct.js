import express from "express";
import { imageGetter } from "../controller/FetchProductImage.controller.js";
import { sellerAuthentication } from "../middleware/SellerAuthencitation.middleware.js";

const router = express.Router();

router.get(
  "/edit-product/:product_id/image",
  sellerAuthentication,
  imageGetter,
);

export default router;
