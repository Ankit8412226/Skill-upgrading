import express from "express";
import * as cartcontroller from "../controllers/cart.controller.js";

const router = express.Router();

router.route('/:customerId/items/:productId')
      .patch(cartcontroller.addQuantityIncart)
      .delete(cartcontroller.removeItemFromCart)
router.route('/:customerId/items')
      .post(cartcontroller.addItemIncart)
router.route('/:customerId/validate')
      .get(cartcontroller.ValidateStock)
router.route('/:customerId/checkout')
      .post(cartcontroller.checkOutFromcart)
router.route('/:customerId/total')
      .get(cartcontroller.getCartTotal)
router.route('/:customerId')
      .get(cartcontroller.getCartOfcustomer)
      .delete(cartcontroller.clearCart)

export default router;
