import express from "express";
import { userCreating } from "../controller/userCreate.js";
import { rateLimiter } from '../middleware/ratelimiter.js'

const router = express.Router();

router.post("/signin", rateLimiter, userCreating);

export default router;
