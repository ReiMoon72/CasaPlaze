import express from "express";
import { createProducts } from "../controller/PostingProduct.controller.js";
import { sellerAuthentication } from "../middleware/SellerAuthencitation.middleware.js";

const router = express.Router();

router.post("/pricing",  sellerAuthentication, createProducts);

export default router;
