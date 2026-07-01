import { Router } from "express";
import {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../controllers/customerController.js";
import {
  getCustomersValidator,
  customerIdValidator,
  createCustomerValidator,
  updateCustomerValidator,
} from "../validators/customer.validator.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import isAdmin from "../middlewares/isAdminMiddleware.js";
import { validateQuery } from "../middlewares/validateQuery.js";
import { validateRequest } from "../middlewares/validateRequest.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  getCustomersValidator,
  validateQuery,
  getCustomers
);

router.get(
  "/:id",
  authMiddleware,
  customerIdValidator,
  validateRequest,
  getCustomerById
);

router.post(
  "/",
  authMiddleware,
  createCustomerValidator,
  validateRequest,
  createCustomer
);

router.put(
  "/:id",
  authMiddleware,
  isAdmin,
  customerIdValidator,
  updateCustomerValidator,
  validateRequest,
  updateCustomer
);

router.delete(
  "/:id",
  authMiddleware,
  isAdmin,
  customerIdValidator,
  validateRequest,
  deleteCustomer
);

export default router;