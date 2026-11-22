import { fetchApplicantController } from "../controller/ApplicantFetch.controller.js";
import express from "express";

const router = express.Router();

router.get("/seller-applicants", fetchApplicantController);

export default router;
