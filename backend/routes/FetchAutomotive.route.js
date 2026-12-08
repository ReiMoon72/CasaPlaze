import express from "express";
import {
  textAutomotiveFetch,
  automotiveImageFetching,
} from "../controller/FetchAutomotive.controller.js";

const router = express.Router();

router.get("/automotive", textAutomotiveFetch);
router.get("/automotive/:id/automotiveImageFetching", automotiveImageFetching);

export default router;
