import {
  fetchTextController,
  fetchImagetController,
} from "../controller/SportItem.controller.js";
import express from "express";

const router = express.Router();

router.get("/sports", fetchTextController);
router.get("/sports/:product_id/imageProductPosted", fetchImagetController);

export default router;
