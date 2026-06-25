import fs from "node:fs/promises";
import { db } from "../config/db.js";

export async function runSqlFile(url) {
  const sql = await fs.readFile(url, "utf8");
  const connection = await db.getConnection();
  try {
    const statements = sql
      .split(/;\s*(?:\r?\n|$)/)
      .map((statement) => statement.trim())
      .filter(Boolean);
    for (const statement of statements) await connection.query(statement);
  } finally {
    connection.release();
  }
}
