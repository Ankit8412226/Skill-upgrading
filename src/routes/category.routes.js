import express from "express";
import * as categorycontroller from "../controllers/category.controller.js";

const router = express.Router();

router.route('/')
      .get(categorycontroller.getAllCategory)
      .post(categorycontroller.createCategories)
router.route('/:id/status')
      .patch(categorycontroller.toggleCategoryStatus)
router.route('/:id')
      .get(categorycontroller.getCateogeryById)
      .put(categorycontroller.updateCategory)
      .delete(categorycontroller.deleteCategoryByid)
export default router;
