import {
  imageGetter,
  imageFetchControllerAppliances,
} from "../controller/AppliancesFetchProdcuts.controller.js";
import express from "express";

const router = express.Router();

router.get("/home-appliances", imageGetter);
router.get(
  "/home-appliances/:product_id/imageApplianceGetter",
  imageFetchControllerAppliances,
);

export default router;
