import { Router } from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import {
  getProductsValidator,
  createProductValidator,
  updateProductValidator,
  productIdValidator,
} from "../validators/product.validator.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import isAdmin from "../middlewares/isAdminMiddleware.js";
import { validateQuery } from "../middlewares/validateQuery.js";
import { validateRequest } from "../middlewares/validateRequest.js";

const router = Router();

router.get(
  "/",
  getProductsValidator,
  validateQuery,
  getProducts
);

router.get(
  "/:id",
  authMiddleware,
  productIdValidator,
  validateRequest,
  getProductById
);

router.post(
  "/",
  authMiddleware,
  isAdmin,
  createProductValidator,
  validateRequest,
  createProduct
);

router.put(
  "/:id",
  authMiddleware,
  isAdmin,
  productIdValidator,
  updateProductValidator,
  validateRequest,
  updateProduct
);

router.delete(
  "/:id",
  authMiddleware,
  isAdmin,
  productIdValidator,
  validateRequest,
  deleteProduct
);

export default router;