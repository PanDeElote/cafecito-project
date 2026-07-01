import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import express from 'express';
import routes from './src/routes/index.js';
import dbConnection from './src/config/database.js';
import errorHandler from './src/middlewares/errorHandler.js';
import setupGlobalErrorHandlers from './src/middlewares/globalErrorHandler.js';
import { apiLimiter } from './src/middlewares/rateLimiter.js';


// Configurar manejadores globales ANTES de crear la app
setupGlobalErrorHandlers();

export const app = express();
app.set("trust proxy", process.env.TRUST_PROXY || 1);

dbConnection();
//connectRedis();
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(","),
    credentials: true,
  }),
);

// Middlewares en el orden correcto
app.use(express.json({ limit: "10kb" }));
app.use("/api", apiLimiter);

// Health check endpoint
app.get("/health", async (req, res, next) => {
  const healthcheck = {
    uptime: process.uptime(),
    status: "OK",
    timestamp: Date.now(),
    database:
      mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
  };
  try {
    res.status(200).json(healthcheck);
  } catch (error) {
    healthcheck.status = "ERROR";
    res.status(503).json(healthcheck);
    next(error);
  }
});

app.use("/img", express.static("public/img"));

// Ruta raíz
app.get("/", (req, res) => {
  res.json({
    message: "E-commerce API",
    version: "1.0.0",
    endpoints: {
      health: "/health",
      api: "/api",
    },
  });
});

app.use('/api', routes);

app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    method: req.method,
    url: req.originalUrl
  });
});

// El errorHandler debe ir AL FINAL, después de todas las rutas
app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});