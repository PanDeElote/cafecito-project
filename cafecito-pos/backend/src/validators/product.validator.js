import { body, query, param } from "express-validator";

export const getProductsValidator = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("page must be a number greater than or equal to 1"),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("limit must be a number between 1 and 100"),

  query("q")
    .optional()
    .isString()
    .withMessage("q must be a string"),
];

export const productIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("invalid product id"),
];

export const createProductValidator = [
  body("name")
    .notEmpty()
    .withMessage("name is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("name must be between 2 and 100 characters"),

  body("price")
    .notEmpty()
    .withMessage("price is required")
    .isFloat({ gt: 0 })
    .withMessage("price must be a number greater than 0"),

  body("stock")
    .notEmpty()
    .withMessage("stock is required")
    .isInt({ min: 0 })
    .withMessage(
      "stock must be an integer greater than or equal to 0"
    ),

  body("image")
    .optional()
    .isString()
    .withMessage("image must be a string"),
];

export const updateProductValidator = [
  body("name")
    .optional()
    .isLength({ min: 2, max: 100 })
    .withMessage("name must be between 2 and 100 characters"),

  body("price")
    .optional()
    .isFloat({ gt: 0 })
    .withMessage("price must be a number greater than 0"),

  body("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage(
      "stock must be an integer greater than or equal to 0"
    ),

  body("image")
    .optional()
    .isString()
    .withMessage("image must be a string"),

  body().custom((value) => {
    const allowedFields = ["name", "price", "stock", "image"]; 
    const hasField = allowedFields.some(
      (field) => value[field] !== undefined
    );
  
    if (!hasField) {
      throw new Error(
        "at least one field must be provided"
      );
    }
  
    return true;
  }),
];