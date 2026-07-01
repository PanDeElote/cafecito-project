import Sale from "../models/sale.js";
import mongoose from "mongoose";
import Product from "../models/product.js";
import Customer from "../models/customer.js"
import { mapSale } from "../utils/sale.mapper.js";
import { buildTicket } from "../utils/ticket.helper.js";
import { calculateDiscount } from "../utils/saleDiscount.helper.js";

function generateSaleId() {
  return `sale-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

function calculateSubtotal(items) {
  return Number(
    items.reduce((total, item) => total + item.lineTotal, 0).toFixed(2)
  );
}

export async function getSales(req, res, next) {
  try {
    const { q = "", page = "1", limit = "20",} = req.query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    const skip = (pageNumber - 1) * limitNumber;

    const filter = {};

    if (q.trim()) {
      filter.saleId = {
        $regex: q.trim(),
        $options: "i",
      };
    }

    const [sales, total] = await Promise.all([
      Sale.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNumber)
        .lean(),

      Sale.countDocuments(filter),
    ]);

    return res.status(200).json({
      data: sales.map(mapSale),
      total,
      page: pageNumber,
      limit: limitNumber,
    });
  } catch (error) {
    next(error);
  }
}

export async function getSaleById(req, res, next) {
  try {
    const { saleId } = req.params;

    const sale = await Sale.findById(saleId).lean();

    if (!sale) {
      return res.status(404).json({
        error: "Sale not found",
        saleId,
      });
    }

    const mappedSale = mapSale(sale);

    return res.status(200).json({
      ...mappedSale,
      ticket: buildTicket(mappedSale),
    });
  } catch (error) {
    next(error);
  }
}

export async function createSale(req, res, next) {
  try {
    const {
      customerId = null,
      paymentMethod = "cash",
      items,
    } = req.body;

    let customer = null;

    if (customerId) {
      customer = await Customer.findById(
        customerId
      );

      if (!customer) {
        return res.status(400).json({
          error: "Customer not found",
          details: [
            {
              customerId,
              message:
                "Customer does not exist",
            },
          ],
        });
      }
    }

    if (!Array.isArray(items) || !items.length) {
      return res.status(400).json({
        error:
          "At least one item is required",
      });
    }

    const productIds = items.map(
      (item) => item.productId
    );

    const products = await Product.find({
      _id: { $in: productIds },
    });

    const productMap = new Map(
      products.map((product) => [
        product._id.toString(),
        product,
      ])
    );

    const productNotFoundErrors = [];

    for (const item of items) {
      if (
        !productMap.has(
          item.productId.toString()
        )
      ) {
        productNotFoundErrors.push({
          productId: item.productId,
          message:
            "Product does not exist",
        });
      }
    }

    if (productNotFoundErrors.length > 0) {
      return res.status(400).json({
        error: "Product not found",
        details: productNotFoundErrors,
      });
    }

    const stockErrors = [];

    for (const item of items) {
      const product = productMap.get(
        item.productId.toString()
      );

      if (item.quantity > product.stock) {
        stockErrors.push({
          productId:
            product._id.toString(),
          productName: product.name,
          available: product.stock,
          requested: item.quantity,
          message: `Only ${product.stock} available, requested ${item.quantity}`,
        });
      }
    }

    if (stockErrors.length > 0) {
      return res.status(400).json({
        error: "Insufficient stock",
        details: stockErrors,
      });
    }

    const saleItems = items.map((item) => {
      const product = productMap.get(
        item.productId.toString()
      );

      const lineTotal = Number(
        (
          product.price * item.quantity
        ).toFixed(2)
      );

      return {
        productId: product._id,
        productNameSnapshot:
          product.name,
        unitPriceSnapshot:
          product.price,
        quantity: item.quantity,
        lineTotal,
      };
    });

    const subtotal =
      calculateSubtotal(saleItems);

    const {
      discountPercent,
      discountAmount,
      total,
    } = calculateDiscount(
      subtotal,
      customer?.purchasesCount ?? 0
    );

    const sale = await Sale.create({
      saleId: generateSaleId(),
      customerId: customer?._id ?? null,
      customerSnapshot: customer
      ? {
          name: customer.name,
          phoneOrEmail: customer.phoneOrEmail,
        }
      : null,
      paymentMethod,
      items: saleItems,
      subtotal,
      discountPercent,
      discountAmount,
      total,
    });

    for (const item of items) {
      const product = productMap.get(
        item.productId.toString()
      );

      product.stock -= item.quantity;

      await product.save();
    }

    if (customer) {
      customer.purchasesCount += 1;

      await customer.save();
    }

    const mappedSale = mapSale(
      sale.toObject()
    );

    return res.status(201).json({
      ...mappedSale,
      ticket: buildTicket(mappedSale),
    });
  } catch (error) {
    next(error);
  }
}

