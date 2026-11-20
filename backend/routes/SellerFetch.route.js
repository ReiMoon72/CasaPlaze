import { controllerSellerAccount } from "../controller/FetchSellers.controller.js";
import express from "express";

const router = express.Router();

router.get("/seller-pages", controllerSellerAccount);

export default router;