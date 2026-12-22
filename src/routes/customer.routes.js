import express from "express";
import * as customercontroller from "../controllers/customer.controller.js";

const router = express.Router();

router.route('/')
      .get(customercontroller.getAllCustomers)
      .post(customercontroller.createCustomer)
router.route('/:id/wishlist')
      .get(customercontroller.getCustomerWishlist)
      .post(customercontroller.addToWishlist)
router.route('/:id/wishlist/:productId')
      .delete(customercontroller.removeFromWishlist)
router.route('/:id/wallet/add')
      .post(customercontroller.addWalletToCustomer)
router.route('/:id/orders')
      .get(customercontroller.getOrderOfcustomer)
router.route('/:id')
      .get(customercontroller.getCustomerById)
      .put(customercontroller.updateCustomerById)
      .delete(customercontroller.deleteCustomerById)

export default router;
