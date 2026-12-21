import express from "express";
import * as brandcontroller from "../controllers/brand.controller.js";

const router = express.Router();

router.route('/')
      .get(brandcontroller.getAllBrand)
      .post(brandcontroller.addBrand)
router.route('/:id')
      .get(brandcontroller.getBrandByid)
      .put(brandcontroller.updateBrandById)
      .delete(brandcontroller.deleteBrandByid)

export default router;
