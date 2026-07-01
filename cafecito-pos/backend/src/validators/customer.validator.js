import { body, param, query } from "express-validator";
import mongoose from "mongoose";

const phoneOrEmailValidator = (value) => {
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const normalizedPhone = value.replace(/[\s()-]/g, "");
  const isPhone = /^\+?\d{7,20}$/.test(normalizedPhone);

  if (!isEmail && !isPhone) {
    throw new Error(
      "Must be a valid email or phone number"
    );
  }

  return true;
};

export const getCustomersValidator = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage(
      "page must be a number greater than or equal to 1"
    ),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage(
      "limit must be a number between 1 and 100"
    ),

  query("q")
    .optional()
    .isString()
    .withMessage("q must be a string")
    .trim(),
];

export const customerIdValidator = [
  param("id")
    .custom((value) =>
      mongoose.Types.ObjectId.isValid(value)
    )
    .withMessage("Invalid customer id"),
];

export const createCustomerValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("name is required")
    .isLength({ min: 2, max: 100 })
    .withMessage(
      "name must be between 2 and 100 characters"
    ),

  body("phoneOrEmail")
    .trim()
    .notEmpty()
    .withMessage("phoneOrEmail is required")
    .custom(phoneOrEmailValidator),
];

export const updateCustomerValidator = [
  body("name")
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage(
      "name must be between 2 and 100 characters"
    ),

  body("phoneOrEmail")
    .optional()
    .trim()
    .custom(phoneOrEmailValidator),
];