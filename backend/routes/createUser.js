import express from "express";
import { userCreating } from "../controller/userCreate.js";
import { rateLimiter } from "../middleware/ratelimiter.js";
import { userAuth } from "../middleware/UserAuthentication.middleware.js";

const router = express.Router();

router.post("/signin", userAuth, rateLimiter, userCreating);

export default router;
