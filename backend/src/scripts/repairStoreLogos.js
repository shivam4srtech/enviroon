import { db } from "../config/db.js";
import { repairMissingStoreLogos } from "../services/sheetImporter.js";

try {
  await repairMissingStoreLogos();
} finally {
  await db.end();
}
