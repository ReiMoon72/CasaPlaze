import {
  fetchImageProductAccessories,
  textFetchAccessories,
} from "../controller/Accessories.controller.js";
import express from "express";

const router = express.Router();

router.get("/accessories", textFetchAccessories);
router.get(
  "/accessories/:product_id/fetchImageAccessories",
  fetchImageProductAccessories,
);

export default router;
