import {
  fetchTextProductBook,
  fetchIMageProducts,
} from "../controller/BookSupplies.controller.js";
import express from "express";

const router = express.Router();

router.get("/school-supplies", fetchTextProductBook);
router.get(
  "/school-supplies/:product_id/fetchImageProducts",
  fetchIMageProducts,
);

export default router;
