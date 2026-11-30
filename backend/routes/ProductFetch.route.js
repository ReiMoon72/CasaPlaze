import {
  productFetching,
  imageGetter,
} from "../controller/FetchProductImage.controller.js";
import { sellerAuthentication } from "../middleware/SellerAuthencitation.middleware.js";
import express from "express";

const router = express.Router();

router.get("/products", sellerAuthentication, productFetching);
router.get("/products/:product_id/image", imageGetter);

export default router;
