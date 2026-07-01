import { Router } from "express";
import {
  getSales,
  getSaleById,
  createSale,
} from "../controllers/saleController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import {
  getSalesValidator,
  saleIdValidator,
  createSaleValidator,
} from "../validators/sale.validator.js";
import { validateQuery } from "../middlewares/validateQuery.js";
import { validateRequest } from "../middlewares/validateRequest.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  getSalesValidator,
  validateQuery,
  getSales
);

router.get(
  "/:saleId",
  authMiddleware,
  saleIdValidator,
  validateRequest,
  getSaleById
);

router.post(
  "/",
  authMiddleware,
  createSaleValidator,
  validateRequest,
  createSale
);

export default router;