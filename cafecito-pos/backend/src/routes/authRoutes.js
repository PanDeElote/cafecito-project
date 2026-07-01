import express from "express";
import { body, query } from "express-validator";
import { validateRequest } from "../middlewares/validateRequest.js";
import { register, login, checkEmail } from "../controllers/authController.js";

const router = express.Router();

router.get(
  "/check-email",
  [
    query("email")
      .isEmail()
      .withMessage("Valid email is required"),
  ],
  validateRequest,
  checkEmail
);

router.post(
  "/register",
  [
    body("username")
      .notEmpty()
      .withMessage("Username is required")
      .isLength({ min: 2, max: 30 })
      .withMessage("Username must be between 2 and 30 characters")
      .trim(),

    body("email")
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Valid email is required")
      .normalizeEmail(),

    body("password")
      .notEmpty()
      .withMessage("Password is required")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters")
      .matches(/\d/)
      .withMessage("Password must contain at least one number")
      .matches(/[a-zA-Z]/)
      .withMessage("Password must contain at least one letter"),
  ],
  validateRequest,
  register
);

router.post(
  "/login",
  [
    body("password")
      .notEmpty()
      .withMessage("Password is required"),

    //Debe venir email o username
    body().custom((value) => {
      if (!value.email && !value.username) {
        throw new Error("Email or username is required");
      }
      return true;
    }),

    body("email")
      .optional()
      .isEmail()
      .withMessage("Invalid email format"),

    body("username")
      .optional()
      .isString()
      .withMessage("Username must be a string"),
  ],
  validateRequest,
  login
);

export default router;