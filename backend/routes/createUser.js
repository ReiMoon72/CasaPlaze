import express from "express";
import { userCreating } from "../controller/userCreate.js";

const router = express.Router();

router.post("/signin", userCreating);

export default router;
