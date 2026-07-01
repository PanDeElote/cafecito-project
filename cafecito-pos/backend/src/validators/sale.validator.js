import { body, param, query } from "express-validator";

export const getSalesValidator = [
  query("page")
  .optional()
  .isInt({ min: 1 })
  .withMessage(
    "page must be a number greater than or equal to 1"
  )
  .toInt(),

  query("limit")
  .optional()
  .isInt({ min: 1, max: 100 })
  .withMessage(
    "limit must be a number between 1 and 100"
  )
  .toInt(),

  query("q")
  .optional()
  .isString()
  .withMessage("q must be a string")
  .trim(),
];

export const saleIdValidator = [
  param("saleId")
  .notEmpty()
  .withMessage("sale id is required"),
];

export const createSaleValidator = [
  body("customerId")
  .optional({ values: "falsy" })
  .isMongoId()
  .withMessage(
    "customerId must be a valid id"
  ),

  body("paymentMethod")
  .optional()
  .trim()
  .isIn([
    "cash",
    "card",
    "transfer",
  ])
  .withMessage(
    "paymentMethod must be one of: cash, card, transfer"
  ),

  body("items")
  .exists()
  .withMessage("items is required")
  .isArray({ min: 1 })
  .withMessage(
    "items cannot be empty (minimum 1 item required)"
  ),

  body("items.*")
  .isObject()
  .withMessage(
    "each item must be an object"
  ),

  body("items.*.productId")
  .exists()
  .withMessage(
    "productId is required"
  )
  .isMongoId()
  .withMessage(
    "productId must be a valid id"
  ),

  body("items.*.quantity")
  .exists()
  .withMessage(
    "quantity is required"
  )
  .isInt({ min: 1 })
  .withMessage(
    "quantity must be a positive integer (greater than or equal to 1)"
  )
  .toInt(),
];