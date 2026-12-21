import express from "express";
import * as suppliercontroller from "../controllers/supplier.controller.js";

const router = express.Router();

router.route('/')
      .get(suppliercontroller.getAllSupliears)
      .post(suppliercontroller.createSupliars)
router.route('/:id/products')
      .get(suppliercontroller.getSupliearsProducts)
router.route('/:id')
      .get(suppliercontroller.getSupliearsByid)
      .put(suppliercontroller.UpdateSupliars)
      .delete(suppliercontroller.deleteSupliarsByid)

export default router;
