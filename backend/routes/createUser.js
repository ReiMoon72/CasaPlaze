import { userCreating } from "../controller/userCreate";
import express from "express";

const router = express.Router();

router.post("/signin", userCreating);

export default router;
