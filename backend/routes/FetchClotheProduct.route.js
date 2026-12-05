import { fetchClothesController } from "../controller/FetchClotheProduct.controller.js";
import express from "express";

const router = express.Router();

router.get("/clothes-products", fetchClothesController);

export default router;
