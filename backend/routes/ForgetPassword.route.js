import { passwordForget } from "../controller/ForgetPassword.controller.js";
import express from "express";

const router = express.Router();

router.patch("/forgot-password", passwordForget);

export default router;
