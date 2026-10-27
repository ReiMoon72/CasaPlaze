import {
  productFetching,
  imageGetter,
} from "../controller/FetchProductImage.controller.js";
import express from "express";

const router = express.Router();

router.get("/products", productFetching);
router.get("/products/:product_id/image", imageGetter);

export default router;
