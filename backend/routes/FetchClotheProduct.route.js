import {
  fetchClothesController,
  clotchesProductImageFetch,
} from "../controller/FetchClotheProduct.controller.js";
import express from "express";

const router = express.Router();

router.get("/clothes-products", fetchClothesController);
router.get(
  "/clothes-products/:product_id/imageClothes",
  clotchesProductImageFetch,
);

export default router;
