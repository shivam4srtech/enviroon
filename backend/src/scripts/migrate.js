import { db } from "../config/db.js";
import { runSqlFile } from "./runSqlFile.js";

try {
  await runSqlFile(new URL("../../database/schema.sql", import.meta.url));

  const storeColumns = [
    ["short_description", "TEXT NULL AFTER slug"],
    ["established_year", "SMALLINT UNSIGNED NULL AFTER logo_url"],
    ["headquarters", "VARCHAR(190) NULL AFTER established_year"],
    ["payment_methods", "JSON NULL AFTER headquarters"],
    ["review_count", "INT UNSIGNED NOT NULL DEFAULT 0 AFTER rating"],
    ["trees_per_order", "SMALLINT UNSIGNED NOT NULL DEFAULT 10 AFTER trees_planted"],
    ["verification_frequency", "VARCHAR(100) NULL AFTER trees_per_order"],
    ["verification_note", "VARCHAR(190) NULL AFTER verification_frequency"],
    ["about_updated_at", "DATE NULL AFTER verification_note"],
    ["meta_title", "VARCHAR(190) NULL AFTER about_updated_at"],
    ["meta_description", "VARCHAR(500) NULL AFTER meta_title"],
  ];
  const [existingStoreColumns] = await db.query("SHOW COLUMNS FROM stores");
  const existingStoreColumnNames = new Set(existingStoreColumns.map((column) => column.Field));
  for (const [name, definition] of storeColumns) {
    if (!existingStoreColumnNames.has(name)) {
      await db.query(`ALTER TABLE stores ADD COLUMN \`${name}\` ${definition}`);
      console.log(`Added stores.${name}.`);
    }
  }

  const [couponSlugColumns] = await db.query("SHOW COLUMNS FROM coupons LIKE 'slug'");
  if (couponSlugColumns.length) {
    const [slugIndexes] = await db.query("SHOW INDEX FROM coupons WHERE Key_name = 'uq_coupon_store_slug'");
    if (slugIndexes.length) await db.query("ALTER TABLE coupons DROP INDEX uq_coupon_store_slug");
    await db.query("ALTER TABLE coupons DROP COLUMN slug");
    console.log("Removed the unused coupon slug column.");
  }
  console.log("Database schema is ready.");
} finally {
  await db.end();
}
