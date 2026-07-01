import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Customer from "../models/Customer.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const customersPath = path.join(
  __dirname,
  "../../data/customers.json"
);

export const seedCustomers = async () => {
  const customers = JSON.parse(
    fs.readFileSync(customersPath, "utf-8")
  );

  await Customer.insertMany(customers, {
    runValidators: true,
  });

  console.log(
    `👥 ${customers.length} customers seeded`
  );
};