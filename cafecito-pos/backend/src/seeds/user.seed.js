import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcrypt";
import User from "../models/User.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const usersPath = path.join(
  __dirname,
  "../../data/users.json"
);

export const seedUsers = async () => {
  const rawUsers = JSON.parse(
    fs.readFileSync(usersPath, "utf-8")
  );

  const password = await bcrypt.hash(
    "password123",
    10
  );

  const users = rawUsers.map((user) => ({
    ...user,
    hashPassword: password,
  }));

  await User.insertMany(users);

  console.log(`👤 ${users.length} users seeded`);
};