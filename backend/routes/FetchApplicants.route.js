import { fetchDataController } from "../controller/FetchApplicants.controller.js";
import express from "express";

const router = express.Router();

router.get("/applicant-preview", fetchDataController)

export default router;