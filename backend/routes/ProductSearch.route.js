import { searchsProducts } from "../controller/ProductSearch.controller.js";
import express from "express";

const router = express.Router();

router.get("/search-result", searchsProducts);

export default router;
