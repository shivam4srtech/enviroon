import { db } from "../config/db.js";
import { runSqlFile } from "./runSqlFile.js";

try {
  await runSqlFile(new URL("../../database/seed.sql", import.meta.url));
  console.log("Seed data loaded.");
} finally {
  await db.end();
}
