import { drizzle } from "drizzle-orm/neon-http";
import "dotenv/config";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  throw new Error("データベースURLを設定してください");
}

export const db = drizzle(DATABASE_URL);
