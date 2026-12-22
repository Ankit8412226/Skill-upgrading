import express from "express";
import * as couponcontroller from "../controllers/coupon.controller.js";

const router = express.Router();

router.route('/')
      .get(couponcontroller.getAllCoupons)
      .post(couponcontroller.createCoupon)
router.route('/validate')
      .post(couponcontroller.validateCoupon)
router.route('/:code')
      .put(couponcontroller.updateCoupon)
      .delete(couponcontroller.deleteCoupon)

export default router;
