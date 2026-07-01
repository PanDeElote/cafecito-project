import mongoose from "mongoose";
import dbConnection from "../config/database.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import Sale from "../models/Sale.js";
import Customer from "../models/customer.js";
import { seedProducts } from "./product.seed.js";
import { seedUsers } from "./user.seed.js";
import { seedSales } from "./sale.seed.js";
import { seedCustomers } from "./customer.seed.js";

const clearDatabase = async () => {
  console.log("🧹 Clearing database...");

  await Sale.deleteMany({});
  await Customer.deleteMany({});
  await User.deleteMany({});
  await Product.deleteMany({});

  console.log("✅ Database cleared");
};

const runSeeds = async () => {
  try {
    await dbConnection();

    console.log("🚀 Starting seed process...");

    await clearDatabase();

    await seedProducts();
    await seedCustomers();
    await seedUsers();
    await seedSales();

    console.log("🎉 Seed completed successfully");

    await mongoose.connection.close();

    console.log("🔌 Database connection closed");

    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed");
    console.error(error);

    await mongoose.connection.close();

    process.exit(1);
  }
};

runSeeds();