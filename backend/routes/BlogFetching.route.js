import express from "express";
import {
  textFetching,
  imageBLogFetchingNow,
} from "../controller/FetchingBlog.controller.js";

const router = express.Router();

router.get("/blog-creation", textFetching, imageBLogFetchingNow)
