import {
  fetchImageProductsFoods,
  textFetch,
} from "../controller/FoodsFruits.controller.js";
import express from "express";

const router = express.Router();

router.get("/foods-fruits", textFetch);
router.get(
  "/foods-fruits/:product_id/imageFetchProducts",
  fetchImageProductsFoods,
);

export default router;
