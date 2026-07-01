import express from 'express';
import authRoutes from "./authRoutes.js";
import productRoutes from "./productRoutes.js";
import customerRoutes from "./customerRoutes.js";
import saleRoutes from "./saleRoutes.js";

const router = express.Router();

router.use('/auth', authRoutes);

router.use('/products', productRoutes);
router.use('/customers', customerRoutes);
router.use('/sales', saleRoutes);

export default router;