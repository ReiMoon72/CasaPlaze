import express from "express";
import { userLogin } from "../controller/LoginUserController.js";

const router = express.Router();

router.post("/login", userLogin);

export default router;
