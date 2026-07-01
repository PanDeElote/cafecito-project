import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Product from "../models/Product.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const productsPath = path.join(
  __dirname,
  "../../data/products.json"
);

export const seedProducts = async () => {
  const products = JSON.parse(
    fs.readFileSync(productsPath, "utf-8")
  );

  await Product.insertMany(products, {
    runValidators: true,
  });

  console.log(`📦 ${products.length} products seeded`);
};