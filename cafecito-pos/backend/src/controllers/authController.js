import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

const generateToken = (user) => {
  if (!process.env.JWT_SECRET) {
    console.log("JWT_SECRET is not configured");
  }
  return jwt.sign(
    {
      userId: user._id,
      username: user.username,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
};

const generatePassword = async (password) => {
  const saltRounds = 10;
  return bcrypt.hash(password, saltRounds);
};

const findUser = async ({ email, username }) => {
  if (email) {
    return User.findOne({ email: email.trim().toLowerCase() });
  }

  if (username) {
    return User.findOne({ username: username.trim() });
  }

  return null;
};

export const checkEmail = async (req, res, next) => {
  try {
    const email = req.query.email
      ?.trim()
      .toLowerCase();

    const exists = await User.exists({
      email,
    });

    res.status(200).json({
      taken: Boolean(exists),
    });
  } catch (error) {
    next(error);
  }
};

export const register = async (req, res, next) => {
  try {
    let { username, email, password } = req.body;

    // Normalizar inputs
    email = email?.trim().toLowerCase();
    username = username?.trim();

    // Validar existencia por email
    const email_exists = await User.findOne({ email });
    if (email_exists) {
      return res.status(400).json({
        message: "Email already in use",
      });
    }

    // Validar existencia por username
    const username_exists = await User.findOne({ username });
    if (username_exists) {
      return res.status(400).json({
        message: "username already in use",
      });
    }

    // Hash password
    const hashPassword = await generatePassword(password);

    // 👤 Crear usuario
    const newUser = new User({
      username,
      email,
      hashPassword,
      role: "seller", // ✅ default explícito
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

// 🔐 Login (email o username)
export const login = async (req, res, next) => {
  try {
    let { email, username, password } = req.body;

    // Normalizar inputs
    email = email?.trim().toLowerCase();
    username = username?.trim();

    // Validar entrada mínima
    if (!email && !username) {
      return res.status(400).json({
        message: "Email or username is required",
      });
    }

    // Buscar usuario
    const user = await findUser({ email, username });

    if (!user) {
      return res.status(400).json({
        message: "User does not exist",
      });
    }

    // Usuario inactivo
    if (!user.isActive) {
      return res.status(403).json({
        message: "Account is deactivated",
      });
    }

    // Comparar contraseña
    const isMatch = await bcrypt.compare(password, user.hashPassword);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // Token
    const token = generateToken(user);

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    next(error);
  }
};