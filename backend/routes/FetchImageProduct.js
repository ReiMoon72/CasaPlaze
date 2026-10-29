import express from "express";
import { imageGetter } from "../controller/FetchProductImage.controller.js";

const router = express.Router();

router.get("/edit-product/:product_id/image", imageGetter);

export default router;
