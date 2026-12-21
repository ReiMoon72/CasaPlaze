import {
  blogControllerFetchImage,
  blogControllerFetchText,
} from "../controller/FetchBlogUserSide.controller.js";
import express from "express";

const router = express.Router();

router.get("/blog", blogControllerFetchText);
router.get("/blog/:blog_id/blogFetchAwaitImage", blogControllerFetchImage);

export default router;
