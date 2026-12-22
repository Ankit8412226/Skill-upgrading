import express from "express";
import * as variantcontroller from "../controllers/variant.controller.js";

const router = express.Router();

router.route('/:id/stock')
      .patch(variantcontroller.updateVariantStock)
router.route('/:id')
      .put(variantcontroller.updateVariant)
      .delete(variantcontroller.deleteVariant)

export default router;
