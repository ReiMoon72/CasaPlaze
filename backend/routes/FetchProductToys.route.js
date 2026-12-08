import {
  fethcText,
  fetchImageProduct,
} from "../controller/FetchProductToys.controller.js";
import express from "express";

const router = express.Router();

router.get("/toy-hobbies", fethcText);
router.get("/toy-hobbies/:product_id/fetchImageProductssss", fetchImageProduct);

export default router;
