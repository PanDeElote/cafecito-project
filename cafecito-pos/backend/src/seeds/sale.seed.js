import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Sale from "../models/Sale.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const salesPath = path.join(
  __dirname,
  "../../data/sales.json"
);

export const seedSales = async () => {
  const sales = JSON.parse(
    fs.readFileSync(salesPath, "utf-8")
  );

  await Sale.insertMany(sales);

  console.log(`🧾 ${sales.length} sales seeded`);
};