import express from "express";
import * as productcontroller from "../controllers/product.controller.js";

const router = express.Router();

router.route('/count')
      .get(productcontroller.countOfProducts)
router.route('/names')
      .get(productcontroller.getProductName)
router.route('/active')
      .get(productcontroller.getAllActiveProducts)
router.route('/inactive')
      .get(productcontroller.getAllInactiveProducts)
router.route('/in-stock')
      .get(productcontroller.getAllInStockProduct)
router.route('/out-of-stock')
      .get(productcontroller.getAllOutOfStockProduct)
router.route('/brands')
      .get(productcontroller.getUniqueBrand)
router.route('/search')
      .get(productcontroller.searchProductByName)
router.route('/price-range')
      .get(productcontroller.getPriceByRange)
router.route('/low-stock')
      .get(productcontroller.getAllProductBelowThreshold)
router.route('/category/:category')
      .get(productcontroller.getAllProductsOfACategory)
router.route('/by-tag/:tag')
      .get(productcontroller.getAllProductByTag)
router.route('/exists/:id')
      .get(productcontroller.checkProductExist)

router.route('/products/top-expensive').get(productcontroller.topNexpenciveProduct)
router.route('/products/top-cheapest').get(productcontroller.topNcheapestProduct)

router.route('/')
      .post(productcontroller.createProduct)
      .get(productcontroller.queryProducts)
router.route('/:id')
       .get(productcontroller.getProductById)
       .put(productcontroller.updateById)
       .patch(productcontroller.updateProductName)
       .delete(productcontroller.deleteProductById)
export default router;
