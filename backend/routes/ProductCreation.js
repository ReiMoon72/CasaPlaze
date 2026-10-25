import express from "express";
import { createProducts } from "../controller/PostingProduct.controller.js";

const router = express.Router();

router.post("/pricing", createProducts);

export default router;
