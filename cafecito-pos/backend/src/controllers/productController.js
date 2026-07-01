import Product from "../models/product.js";
import { mapProduct } from "../utils/product.mapper.js";

export async function getProducts(req, res, next) {
  try {
    const { q = "", page = "1", limit = "10" } = req.query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    const skip = (pageNumber - 1) * limitNumber;

    const filter = {};

    if (q.trim()) {
      filter.name = {
        $regex: q.trim(),
        $options: "i",
      };
    }

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort({ 
          createdAt: -1, 
          _id: -1,
        })
        .skip(skip)
        .limit(limitNumber)
        .lean(),

      Product.countDocuments(filter),
    ]);

    return res.status(200).json({
      data: products.map(mapProduct),
      total,
      page: pageNumber,
      limit: limitNumber,
    });
  } catch (error) {
    next(error);
  }
}

export async function getProductById(req, res, next) {
  try {
    const { id } = req.params;

    const product = await Product.findById(id).lean();

    if (!product) {
      return res.status(404).json({
        error: "Product not found",
        id,
      });
    }

    return res.status(200).json(mapProduct(product));
  } catch (error) {
    next(error);
  }
}

export async function createProduct(req, res, next) {
  try {
    const { name, price, stock, image } = req.body;

    const product = await Product.create({
      name: name.trim(),
      price: Number(price),
      stock: Number(stock),
      image,
    });

    return res.status(201).json(mapProduct(product));
  } catch (error) {
    next(error);
  }
}

export async function updateProduct(req, res, next) {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        error: "Product not found",
        id,
      });
    }

    const { name, price, stock, image } = req.body;

    if (name !== undefined) {
      product.name = name.trim();
    }

    if (price !== undefined) {
      product.price = Number(price);
    }

    if (stock !== undefined) {
      product.stock = Number(stock);
    }

    if (image !== undefined) {
      product.image = image;
    }

    await product.save();

    return res.status(200).json(mapProduct(product));
  } catch (error) {
    next(error);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        error: "Product not found",
        id,
      });
    }

    return res.status(200).json({
      message: "Product deleted successfully",
      id,
    });
  } catch (error) {
    next(error);
  }
}