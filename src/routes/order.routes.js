import express from "express";
import * as ordercontroller from "../controllers/order.controller.js";

const router = express.Router();

router.route('/')
      .get(ordercontroller.getAllOrder)
      .post(ordercontroller.createOrder)
router.route('/:id')
      .get(ordercontroller.getOrderById)

export default router;
