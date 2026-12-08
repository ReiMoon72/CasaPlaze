import express from "express";
import {
  fetchText,
  fetchImageProduct,
} from "../controller/PetSupplies.controller.js";

const router = express.Router();

router.get("/pet-supplies", fetchText);
router.get("/pet-supllies/:id/fetchImageProductSupplies", fetchImageProduct);

export default router;
