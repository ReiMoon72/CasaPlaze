import express from "express";
import { controllerBlogFunction } from "../controller/controller.blogPost.js";

const router = express.Router();

router.post("/blog-preview", controllerBlogFunction);

export default router;
