import mysql from "mysql2/promise";
import { env } from "./env.js";

export const db = mysql.createPool({
  ...env.db,
  waitForConnections: true,
  queueLimit: 0,
  decimalNumbers: true,
  namedPlaceholders: true,
  charset: "utf8mb4",
});

export async function testDatabase() {
  const connection = await db.getConnection();
  try {
    await connection.ping();
  } finally {
    connection.release();
  }
}
