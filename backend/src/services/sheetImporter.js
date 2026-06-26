import crypto from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { db } from "../config/db.js";

const DEFAULT_LOGO = "";
const GOOGLE_SCOPE = "https://www.googleapis.com/auth/spreadsheets.readonly";
const DEFAULT_SERVICE_ACCOUNT_FILE = fileURLToPath(new URL("../../service_account.json", import.meta.url));
const LOGO_UPLOAD_DIRECTORY = fileURLToPath(new URL("../public/uploads/store-logos/", import.meta.url));
const LOGO_DEV_TOKEN = "pk_SVG66_NkQlOASKTx_vLLmw";
const MAX_LOGO_BYTES = 2 * 1024 * 1024;

function text(value) {
  return String(value ?? "").trim();
}

function htmlEscape(value) {
  return text(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function slugify(value) {
  return text(value)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 190);
}

function extractUrl(value) {
  const input = text(value);
  if (!input) return "";

  const markdown = input.match(/\((https?:\/\/[^)]+)\)/i);
  if (markdown) return markdown[1].trim();

  const plain = input.match(/https?:\/\/[^\s)]+/i);
  return plain ? plain[0].trim() : "";
}

function originFromUrl(value) {
  try {
    const url = new URL(value);
    return `${url.protocol}//${url.hostname}`;
  } catch {
    return "";
  }
}

function domainFromUrl(value) {
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function logoDevUrl(domain) {
  const cleanDomain = text(domain).replace(/^www\./, "");
  if (!cleanDomain) return DEFAULT_LOGO;

  const query = new URLSearchParams({
    format: "png",
    size: "256",
  });

  if (LOGO_DEV_TOKEN) {
    query.set("token", LOGO_DEV_TOKEN);
  }

  return `https://img.logo.dev/${encodeURIComponent(cleanDomain)}?${query.toString()}`;
}

function imageExtension(buffer, contentType = "") {
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return "jpg";
  if (buffer.length >= 6 && ["GIF87a", "GIF89a"].includes(buffer.subarray(0, 6).toString("ascii"))) return "gif";
  if (buffer.length >= 12 && buffer.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WEBP") return "webp";
  if (/png/i.test(contentType)) return "png";
  if (/jpe?g/i.test(contentType)) return "jpg";
  if (/gif/i.test(contentType)) return "gif";
  if (/webp/i.test(contentType)) return "webp";
  return null;
}

async function bufferFromResponse(response) {
  const reader = response.body?.getReader();
  if (!reader) return Buffer.from(await response.arrayBuffer());

  const chunks = [];
  let size = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_LOGO_BYTES) throw new Error("Remote logo is larger than 2 MB.");
    chunks.push(Buffer.from(value));
  }

  return Buffer.concat(chunks);
}

async function downloadLogoToLocalUrl(sourceUrl, slug) {
  if (!sourceUrl) return DEFAULT_LOGO;

  const response = await fetch(sourceUrl);
  if (!response.ok) throw new Error(`Logo download failed (${response.status}).`);

  const image = await bufferFromResponse(response);
  const extension = imageExtension(image, response.headers.get("content-type") || "");
  if (!extension) throw new Error("Remote logo is not a supported image type.");

  await mkdir(LOGO_UPLOAD_DIRECTORY, { recursive: true });
  const filename = `${slugify(slug) || crypto.randomUUID()}-${Date.now()}.${extension}`;
  await writeFile(path.join(LOGO_UPLOAD_DIRECTORY, filename), image, { flag: "wx" });
  return `/uploads/store-logos/${filename}`;
}

function splitLines(value) {
  return text(value)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function firstNonEmpty(...values) {
  return values.map(text).find(Boolean) || "";
}

function normalizeHeader(value) {
  return text(value).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function rowValues(row, ...headers) {
  const wanted = new Set(headers.map(normalizeHeader));
  const values = [];

  for (const [key, value] of Object.entries(row)) {
    if (key === "__sheetRow") continue;
    const normalizedKey = normalizeHeader(key).replace(/\s+\d+$/, "");
    if (wanted.has(normalizedKey) && text(value)) values.push(text(value));
  }

  return values;
}

function rowValue(row, ...headers) {
  return rowValues(row, ...headers)[0] || "";
}

function paragraphHtml(value) {
  const trimmed = text(value);
  if (!trimmed) return "";

  return trimmed
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${htmlEscape(paragraph).replace(/\r?\n/g, "<br>")}</p>`)
    .join("");
}

function sectionHtml(title, value, list = false) {
  const trimmed = text(value);
  if (!trimmed) return "";

  if (list) {
    const items = splitLines(trimmed)
      .map((line) => `<li>${htmlEscape(line.replace(/^\d+[.)]\s*/, ""))}</li>`)
      .join("");
    return items ? `<h3>${htmlEscape(title)}</h3><ul>${items}</ul>` : "";
  }

  return `<h3>${htmlEscape(title)}</h3>${paragraphHtml(trimmed)}`;
}

function parseFaqs(value) {
  const lines = splitLines(value);
  const faqs = [];

  for (let index = 0; index < lines.length; index += 2) {
    const question = lines[index];
    const answer = lines[index + 1];
    if (!question || !answer) continue;
    faqs.push({
      question: question.endsWith("?") ? question : `${question}?`,
      answer,
    });
  }

  return faqs;
}

function parseCoupons(row) {
  const descriptionText = firstNonEmpty(
    ...rowValues(
      row,
      "Add Coupons descriptions",
      "Add Coupons description",
      "Coupon descriptions",
      "products",
    ),
  );
  const descriptions = splitLines(descriptionText);
  const codes = splitLines(firstNonEmpty(...rowValues(row, "Coupon", "Coupons", "coupon code"))).map((code) => code.toUpperCase());

  return descriptions.map((line, index) => {
    const percent = line.match(/(?:\b|^)(100|[1-9]?\d)%/);
    const inlineCode = line.match(/\bcode\s*[:-]?\s*([A-Z0-9_-]{3,})/i);
    const code = codes[index] || inlineCode?.[1] || "";
    const freeShipping = /free\s+shipping/i.test(line);
    const discountValue = percent ? `${percent[1]}% Off` : (freeShipping ? "Free Shipping" : "Deal");

    return {
      title: percent ? `${percent[1]}% Off Coupon` : (freeShipping ? "Free Shipping Deal" : line.slice(0, 200)),
      description: line,
      code,
      couponType: code ? "code" : "deal",
      discountValue,
      minimumSpend: null,
      terms: "Imported from Google Sheet. Verify merchant terms before publishing.",
      startsAt: null,
      endsAt: null,
      status: "active",
      isFeatured: index === 0,
    };
  });
}

function parseRowNumbers(value) {
  const input = text(value);
  if (!input) return [];

  const rows = new Set();
  for (const part of input.split(",")) {
    const range = part.trim().match(/^(\d+)\s*-\s*(\d+)$/);
    if (range) {
      const start = Number(range[1]);
      const end = Number(range[2]);
      for (let row = Math.min(start, end); row <= Math.max(start, end); row += 1) rows.add(row);
      continue;
    }

    const number = Number(part.trim());
    if (Number.isInteger(number) && number > 1) rows.add(number);
  }

  return [...rows].sort((a, b) => a - b);
}

function sheetInfo(sheetUrl) {
  const input = text(sheetUrl);
  if (!input) throw Object.assign(new Error("Google Sheet URL is required."), { status: 422 });
  const id = input.match(/\/spreadsheets\/d\/([^/]+)/)?.[1] || input.match(/\/d\/([^/]+)/)?.[1];
  if (!id) throw Object.assign(new Error("Could not find spreadsheet id in the URL."), { status: 422 });
  const gid = input.match(/[?&#]gid=(\d+)/)?.[1] || "0";

  return { id, gid };
}

function csvExportUrl(sheetUrl) {
  const input = text(sheetUrl);
  if (!input) throw Object.assign(new Error("Google Sheet URL is required."), { status: 422 });
  if (/format=csv|output=csv/i.test(input)) return input;

  const { id, gid } = sheetInfo(input);
  return `https://docs.google.com/spreadsheets/d/${id}/export?format=csv&gid=${gid}`;
}

function base64Url(value) {
  return Buffer.from(value)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function serviceAccountCredentials() {
  const file = process.env.GOOGLE_SERVICE_ACCOUNT_FILE || DEFAULT_SERVICE_ACCOUNT_FILE;
  if (!existsSync(file)) return null;

  const credentials = JSON.parse(await readFile(file, "utf8"));
  if (!credentials.client_email || !credentials.private_key) {
    throw Object.assign(new Error("service_account.json is missing client_email or private_key."), { status: 422 });
  }

  return credentials;
}

async function googleAccessToken(credentials) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "RS256", typ: "JWT" };
  const claim = {
    iss: credentials.client_email,
    scope: GOOGLE_SCOPE,
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now,
  };

  const unsigned = `${base64Url(JSON.stringify(header))}.${base64Url(JSON.stringify(claim))}`;
  const signature = crypto
    .createSign("RSA-SHA256")
    .update(unsigned)
    .sign(credentials.private_key);

  const assertion = `${unsigned}.${base64Url(signature)}`;
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  const payload = await response.json();
  if (!response.ok) {
    throw Object.assign(new Error(payload.error_description || payload.error || "Google service account authentication failed."), { status: 422 });
  }

  return payload.access_token;
}

function quoteSheetTitle(title) {
  return `'${String(title).replace(/'/g, "''")}'`;
}

async function rowsFromGoogleSheetsApi(sheetUrl) {
  const credentials = await serviceAccountCredentials();
  if (!credentials) return null;

  const { id, gid } = sheetInfo(sheetUrl);
  const token = await googleAccessToken(credentials);
  const metadataResponse = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(id)}?fields=sheets.properties`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const metadata = await metadataResponse.json();

  if (!metadataResponse.ok) {
    throw Object.assign(new Error(metadata.error?.message || "Could not read Google Sheet metadata. Share the sheet with the service account email."), { status: 422 });
  }

  const sheet = metadata.sheets?.find((item) => String(item.properties?.sheetId) === String(gid)) || metadata.sheets?.[0];
  const title = sheet?.properties?.title;
  if (!title) throw Object.assign(new Error("Could not determine sheet tab name."), { status: 422 });

  const range = `${quoteSheetTitle(title)}!A:ZZ`;
  const valuesResponse = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(id)}/values/${encodeURIComponent(range)}?majorDimension=ROWS`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const valuesPayload = await valuesResponse.json();

  if (!valuesResponse.ok) {
    throw Object.assign(new Error(valuesPayload.error?.message || "Could not read Google Sheet rows."), { status: 422 });
  }

  const [headers = [], ...valueRows] = valuesPayload.values || [];
  const cleanHeaders = headers.map((header) => text(header));
  return valueRows.map((cells, index) => {
    const row = { __sheetRow: index + 2 };
    cells.forEach((cell, cellIndex) => {
      const header = cleanHeaders[cellIndex] || `Column ${cellIndex + 1}`;
      if (row[header] && text(cell)) {
        row[`${header} ${cellIndex + 1}`] = cell;
      } else {
        row[header] = cell;
      }
    });
    return row;
  });
}

function parseCsv(csv) {
  const rows = [];
  let current = "";
  let row = [];
  let inQuotes = false;

  for (let index = 0; index < csv.length; index += 1) {
    const char = csv[index];
    const next = csv[index + 1];

    if (char === '"' && inQuotes && next === '"') {
      current += '"';
      index += 1;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      row.push(current);
      current = "";
    } else if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(current);
      if (row.some((cell) => cell !== "")) rows.push(row);
      row = [];
      current = "";
    } else {
      current += char;
    }
  }

  row.push(current);
  if (row.some((cell) => cell !== "")) rows.push(row);
  return rows;
}

function rowsFromCsv(csv) {
  const parsed = parseCsv(csv);
  const headers = (parsed.shift() || []).map((header) => text(header));

  return parsed.map((cells, index) => {
    const row = { __sheetRow: index + 2 };
    cells.forEach((cell, cellIndex) => {
      const header = headers[cellIndex] || `Column ${cellIndex + 1}`;
      if (row[header] && text(cell)) {
        row[`${header} ${cellIndex + 1}`] = cell;
      } else {
        row[header] = cell;
      }
    });
    return row;
  });
}

function buildDescription(row) {
  const couponDescriptions = firstNonEmpty(...rowValues(row, "Add Coupons descriptions", "Add Coupons description", "Coupon descriptions"));
  const couponCodes = firstNonEmpty(...rowValues(row, "Coupon", "Coupons", "coupon code"));
  const contact = rowValue(row, "contact", "Contact");
  const imageNotes = rowValue(row, "image", "Image");

  const parts = [
    sectionHtml("About", rowValue(row, "about", "About")),
    sectionHtml("More About Store", rowValue(row, "More About Store")),
    sectionHtml("Product Description", rowValue(row, "Product Description")),
    sectionHtml("Current Coupon Highlights", couponDescriptions, true),
    sectionHtml("Coupon Codes", couponCodes, true),
    sectionHtml("Contact", contact),
    sectionHtml("Money-Saving Tips", rowValue(row, "money-saving tips", "Money-saving tips"), true),
    sectionHtml("Why Shop Through Enviroon?", rowValue(row, "Why Shop Through Enviroon?")),
    extractUrl(imageNotes) ? "" : sectionHtml("Image Notes", imageNotes),
  ].filter(Boolean);

  return parts.join("\n");
}

function nameFromStoreCell(value) {
  const input = text(value);
  if (!input) return "";

  const url = extractUrl(input);
  if (!url) return input;

  try {
    const hostname = new URL(url).hostname.replace(/^www\./, "");
    return hostname.split(".")[0].replace(/[-_]+/g, " ");
  } catch {
    return input;
  }
}

async function storeValuesFromRow(row) {
  const storeCell = rowValue(row, "store_url", "Store", "store", "name", "Name");
  const name = nameFromStoreCell(storeCell);
  const affiliateUrl = extractUrl(rowValue(row, "Aff Url", "Affiliate URL", "affiliate_url", "affiliate url"));
  const explicitWebsiteUrl = extractUrl(rowValue(row, "website_url", "website", "Website", "store website", "home url", "store_url"));
  const websiteUrl = explicitWebsiteUrl || originFromUrl(affiliateUrl);
  const slug = slugify(name || websiteUrl.replace(/^https?:\/\/(www\.)?/, ""));
  const titleProduct = rowValue(row, "seo_titles_product", "seo titles_product", "titles_product", "title product");
  const shortDescription = firstNonEmpty(rowValue(row, "one line below h1"), rowValue(row, "short_description"), rowValue(row, "about"));
  const couponDescriptions = rowValue(row, "Add Coupons descriptions", "Add Coupons description", "Coupon descriptions");
  const metaTitle = firstNonEmpty(
    rowValue(row, "meta_title", "seo title", "seo_title"),
    titleProduct ? `${name} Coupons for ${titleProduct}` : `${name} Coupons & Promo Codes`,
  );
  const metaDescription = firstNonEmpty(
    rowValue(row, "meta_description", "seo description", "seo_description"),
    shortDescription,
    couponDescriptions,
    `Find verified ${name} coupons, promo codes and offers on Enviroon.`,
  );
  const imageInstruction = rowValue(row, "image", "Image");
  const logoDomain = domainFromUrl(websiteUrl) || domainFromUrl(affiliateUrl);
  const remoteLogoUrl = extractUrl(imageInstruction) || logoDevUrl(logoDomain);
  let logoUrl = DEFAULT_LOGO;

  try {
    logoUrl = await downloadLogoToLocalUrl(remoteLogoUrl, slug || name || logoDomain);
  } catch {
    logoUrl = DEFAULT_LOGO;
  }

  return {
    name,
    slug,
    shortDescription,
    description: buildDescription(row),
    websiteUrl,
    affiliateUrl,
    logoUrl,
    establishedYear: null,
    headquarters: "",
    paymentMethods: [],
    rating: 0,
    reviewCount: 0,
    treesPlanted: 0,
    treesPerOrder: 10,
    verificationFrequency: "Imported from sheet",
    verificationNote: "Imported coupon records should be verified before publication.",
    aboutUpdatedAt: new Date().toISOString().slice(0, 10),
    metaTitle: metaTitle.slice(0, 190),
    metaDescription: metaDescription.slice(0, 500),
    isFeatured: false,
    isActive: true,
  };
}

async function categoryIdsForRow(connection, row) {
  const categories = rowValue(row, "category", "Category", "categories")
    .split(/[\/,|]/)
    .map((category) => text(category))
    .filter(Boolean);

  const ids = [];
  for (const categoryName of categories) {
    const slug = slugify(categoryName);
    const [existing] = await connection.execute("SELECT id FROM categories WHERE slug=?", [slug]);
    if (existing[0]) {
      ids.push(existing[0].id);
      continue;
    }

    const [created] = await connection.execute(
      "INSERT INTO categories (name, slug, description, icon, color, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [categoryName, slug, `Latest ${categoryName} coupons and eco-friendly deals.`, "Tag", "#1F7A4D", 0, 1],
    );
    ids.push(created.insertId);
  }

  return ids;
}

async function importRow(connection, row, { replaceCoupons }) {
  const values = await storeValuesFromRow(row);
  if (!values.name || !values.slug) throw new Error("Missing store name.");

  const [existing] = await connection.execute("SELECT id FROM stores WHERE slug=? OR name=? LIMIT 1", [values.slug, values.name]);
  const storeId = existing[0]?.id || null;
  const params = [values.name, values.slug, values.shortDescription, values.description, values.websiteUrl, values.affiliateUrl, values.logoUrl, values.establishedYear, values.headquarters, JSON.stringify(values.paymentMethods), values.rating, values.reviewCount, values.treesPlanted, values.treesPerOrder, values.verificationFrequency, values.verificationNote, values.aboutUpdatedAt, values.metaTitle, values.metaDescription, values.isFeatured, values.isActive];

  let savedStoreId = storeId;
  if (storeId) {
    await connection.execute(
      "UPDATE stores SET name=?, slug=?, short_description=?, description=?, website_url=?, affiliate_url=?, logo_url=?, established_year=?, headquarters=?, payment_methods=?, rating=?, review_count=?, trees_planted=?, trees_per_order=?, verification_frequency=?, verification_note=?, about_updated_at=?, meta_title=?, meta_description=?, is_featured=?, is_active=? WHERE id=?",
      [...params, storeId],
    );
  } else {
    const [created] = await connection.execute(
      "INSERT INTO stores (name, slug, short_description, description, website_url, affiliate_url, logo_url, established_year, headquarters, payment_methods, rating, review_count, trees_planted, trees_per_order, verification_frequency, verification_note, about_updated_at, meta_title, meta_description, is_featured, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      params,
    );
    savedStoreId = created.insertId;
  }

  const categoryIds = await categoryIdsForRow(connection, row);
  await connection.execute("DELETE FROM store_categories WHERE store_id=?", [savedStoreId]);
  for (const categoryId of categoryIds) {
    await connection.execute("INSERT IGNORE INTO store_categories (store_id, category_id) VALUES (?, ?)", [savedStoreId, categoryId]);
  }

  if (replaceCoupons) await connection.execute("DELETE FROM coupons WHERE store_id=?", [savedStoreId]);
  const coupons = parseCoupons(row);
  for (const coupon of coupons) {
    const [existingCoupon] = await connection.execute(
      "SELECT id FROM coupons WHERE store_id=? AND title=? LIMIT 1",
      [savedStoreId, coupon.title],
    );
    if (existingCoupon[0]) continue;

    await connection.execute(
      "INSERT INTO coupons (store_id, title, description, code, coupon_type, discount_value, minimum_spend, terms, starts_at, ends_at, status, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [savedStoreId, coupon.title, coupon.description, coupon.code, coupon.couponType, coupon.discountValue, coupon.minimumSpend, coupon.terms, coupon.startsAt, coupon.endsAt, coupon.status, coupon.isFeatured],
    );
  }

  await connection.execute("DELETE FROM store_faqs WHERE store_id=?", [savedStoreId]);
  const faqs = parseFaqs(rowValue(row, "faqs", "FAQs", "Faqs", "faq"));
  for (const [index, faq] of faqs.entries()) {
    await connection.execute(
      "INSERT INTO store_faqs (store_id, question, answer, sort_order, is_active) VALUES (?, ?, ?, ?, ?)",
      [savedStoreId, faq.question, faq.answer, (index + 1) * 10, 1],
    );
  }

  return {
    id: savedStoreId,
    name: values.name,
    slug: values.slug,
    created: !storeId,
    coupons: coupons.length,
    faqs: faqs.length,
  };
}

export async function importStoresFromSheet(options) {
  let rows = [];
  const response = await fetch(csvExportUrl(options.sheetUrl));
  if (response.ok) {
    rows = rowsFromCsv(await response.text());
  } else {
    const apiRows = await rowsFromGoogleSheetsApi(options.sheetUrl);
    if (!apiRows) {
      throw Object.assign(new Error(`Could not fetch sheet CSV (${response.status}). Share the sheet, publish it as CSV, or add backend/service_account.json and share the sheet with its client_email.`), { status: 422 });
    }
    rows = apiRows;
  }

  const rowNumbers = parseRowNumbers(options.rows);
  const from = Number(options.from);
  const to = Number(options.to);
  const selectedRows = rows.filter((row) => {
    if (rowNumbers.length) return rowNumbers.includes(row.__sheetRow);
    if (Number.isInteger(from) && Number.isInteger(to)) return row.__sheetRow >= from && row.__sheetRow <= to;
    if (Number.isInteger(from)) return row.__sheetRow >= from;
    return true;
  });

  const limit = Number(options.limit);
  const limitedRows = Number.isInteger(limit) && limit > 0 ? selectedRows.slice(0, limit) : selectedRows;
  const results = [];

  for (const row of limitedRows) {
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();
      const result = await importRow(connection, row, { replaceCoupons: options.replaceCoupons });
      await connection.commit();
      results.push({ row: row.__sheetRow, status: "imported", ...result });
    } catch (error) {
      await connection.rollback();
      results.push({ row: row.__sheetRow, status: "failed", error: error.message });
    } finally {
      connection.release();
    }
  }

  return {
    totalRows: rows.length,
    selectedRows: limitedRows.length,
    imported: results.filter((result) => result.status === "imported").length,
    failed: results.filter((result) => result.status === "failed").length,
    results,
  };
}
