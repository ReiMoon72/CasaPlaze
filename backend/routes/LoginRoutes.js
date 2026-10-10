import express from "express";
import { userLogin } from "../controller/LoginUserController.js";
import { rateLimiter } from "../middleware/ratelimiter.js";

const router = express.Router();

router.post("/login", rateLimiter, userLogin);

export default router;
