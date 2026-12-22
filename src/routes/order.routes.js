import express from "express";
import * as ordercontroller from "../controllers/order.controller.js";

const router = express.Router();

router.route('/')
      .get(ordercontroller.getAllOrder)
      .post(ordercontroller.createOrder)
router.route('/stats')
      .get(ordercontroller.getOrderStats)
router.route('/top-products')
      .get(ordercontroller.getTopOrderedProducts)
router.route('/:id/status')
      .patch(ordercontroller.updateOrderStatus)
router.route('/:id/cancel')
      .post(ordercontroller.cancelOrder)
router.route('/:id/apply-coupon')
      .post(ordercontroller.applyCouponToOrder)
router.route('/:id/pay-with-wallet')
      .post(ordercontroller.payWithWallet)
router.route('/:id')
      .get(ordercontroller.getOrderById)

export default router;
