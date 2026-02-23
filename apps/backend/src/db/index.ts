import { Pool } from "pg";
import { env } from "../config/env";
import fs from "fs";
import path from "path";

export const db = new Pool({
  connectionString: env.databaseUrl,
});

export const initDb = async () => {
  const schemaPath = path.join(__dirname, "models/lead.sql");
  const sql = fs.readFileSync(schemaPath, "utf-8");

  await db.query(sql);
  console.log("Database initialized");
};

export const connectDb = async () => {
  try {
    await db.connect();
    console.log("Database connected");
  } catch (error) {
    console.error("Database connection error", error);
    process.exit(1);
  }
};
