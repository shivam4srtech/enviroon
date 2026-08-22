import crypto from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { db } from "../config/db.js";
import { buildStoreMetaDescription, buildStoreMetaTitle } from "../utils/storeSeo.js";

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

function googleFaviconUrl(domain) {
  const cleanDomain = text(domain).replace(/^www\./, "");
  if (!cleanDomain) return DEFAULT_LOGO;
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(cleanDomain)}&sz=128`;
}

function imageExtension(buffer, contentType = "") {
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return "jpg";
  if (buffer.length >= 6 && ["GIF87a", "GIF89a"].includes(buffer.subarray(0, 6).toString("ascii"))) return "gif";
  if (buffer.length >= 12 && buffer.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WEBP") return "webp";

  const head = buffer.subarray(0, Math.min(buffer.length, 256)).toString("utf8").trimStart();
  if (/^<\?xml/i.test(head) || /^<svg[\s>]/i.test(head) || /svg/i.test(contentType)) return "svg";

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

  const response = await fetch(sourceUrl, {
    redirect: "follow",
    headers: {
      "user-agent": "Mozilla/5.0 (compatible; EnviroonImporter/1.0)",
      accept: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
    },
  });
  if (!response.ok) throw new Error(`Logo download failed (${response.status}).`);

  const image = await bufferFromResponse(response);
  if (!image.length) throw new Error("Remote logo is empty.");

  const extension = imageExtension(image, response.headers.get("content-type") || "");
  if (!extension) throw new Error("Remote logo is not a supported image type.");

  await mkdir(LOGO_UPLOAD_DIRECTORY, { recursive: true });
  const filename = `${slugify(slug) || crypto.randomUUID()}-${Date.now()}-${crypto.randomBytes(3).toString("hex")}.${extension}`;
  await writeFile(path.join(LOGO_UPLOAD_DIRECTORY, filename), image, { flag: "wx" });
  return `/uploads/store-logos/${filename}`;
}

function logoCandidateUrls({ imageInstruction, websiteUrl, affiliateUrl }) {
  const candidates = [];
  const fromSheet = extractUrl(imageInstruction);
  if (fromSheet) candidates.push(fromSheet);

  const domain = domainFromUrl(websiteUrl) || domainFromUrl(affiliateUrl) || domainFromUrl(fromSheet);
  if (domain) {
    const logoDev = logoDevUrl(domain);
    if (logoDev) candidates.push(logoDev);
    const favicon = googleFaviconUrl(domain);
    if (favicon) candidates.push(favicon);
  }

  return [...new Set(candidates.filter(Boolean))];
}

async function resolveStoreLogoUrl({ imageInstruction, websiteUrl, affiliateUrl, slug, existingLogoUrl = "" }) {
  const candidates = logoCandidateUrls({ imageInstruction, websiteUrl, affiliateUrl });

  for (const candidate of candidates) {
    try {
      const localUrl = await downloadLogoToLocalUrl(candidate, slug);
      if (localUrl) return localUrl;
    } catch {
      // Try the next candidate (sheet URL, logo.dev, favicon).
    }
  }

  return text(existingLogoUrl) || DEFAULT_LOGO;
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

function compactHeader(value) {
  return text(value).toLowerCase().replace(/[^a-z0-9]+/g, "").replace(/\d+$/, "");
}

function aboutStoreValue(row) {
  let aboutStore = "";
  let about = "";

  for (const [key, value] of Object.entries(row)) {
    if (key.startsWith("__") || !text(value)) continue;
    const compact = compactHeader(key);
    if (!compact || compact.includes("moreabout")) continue;
    if (compact === "aboutstore" || compact.includes("aboutstore")) {
      aboutStore = text(value);
      break;
    }
    if (compact === "about" && !about) about = text(value);
  }

  return aboutStore || about;
}

function rowValues(row, ...headers) {
  const wanted = new Set(headers.map(normalizeHeader));
  const values = [];

  for (const [key, value] of Object.entries(row)) {
    if (key.startsWith("__")) continue;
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

function screenshotImageUrls(row) {
  const raw = firstNonEmpty(...rowValues(row, "Screenshot Image", "screenshot image", "screenshot_image", "Screenshot Images"));
  if (!raw) return [];

  return raw
    .split(/\r?\n/)
    .map((line) => extractUrl(line))
    .filter(Boolean);
}

function productDescriptionBlocks(value) {
  const trimmed = text(value);
  if (!trimmed) return [];

  return trimmed
    .split(/\n\s*\n/)
    .map((block) => text(block))
    .filter(Boolean)
    .map((block) => {
      const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      const [title = "", ...bodyLines] = lines;
      return {
        title,
        body: bodyLines.join("\n"),
      };
    });
}

function buildProductShowcaseHtml(images, blocks) {
  const count = Math.max(images.length, blocks.length);
  if (count === 0) return "";

  const items = [];
  for (let index = 0; index < count; index += 1) {
    const imageUrl = images[index] || "";
    const block = blocks[index] || { title: "", body: "" };
    const title = text(block.title);
    const body = text(block.body);
    if (!imageUrl && !title && !body) continue;

    const imageHtml = imageUrl
      ? `<img src="${htmlEscape(imageUrl)}" alt="${htmlEscape(title || "Product screenshot")}" loading="lazy" referrerpolicy="no-referrer" />`
      : "";
    const titleHtml = title ? `<h4>${htmlEscape(title)}</h4>` : "";
    const bodyHtml = body
      ? body
          .split(/\n{2,}/)
          .map((paragraph) => `<p>${htmlEscape(paragraph).replace(/\r?\n/g, "<br>")}</p>`)
          .join("")
      : "";

    items.push(`<article class="product-showcase-item">${imageHtml}${titleHtml}${bodyHtml}</article>`);
  }

  if (!items.length) return "";
  return `<h3>Product Description</h3><section class="product-showcase">${items.join("")}</section>`;
}

function productDescriptionSection(row) {
  const images = screenshotImageUrls(row);
  const productText = rowValue(row, "Product Description", "product description", "Product Descriptions");
  const blocks = productDescriptionBlocks(productText);

  if (images.length || blocks.length) {
    return buildProductShowcaseHtml(images, blocks);
  }

  return "";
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

function couponTextBlocks(value) {
  const trimmed = text(value);
  if (!trimmed) return [];

  return trimmed
    .split(/\n\s*\n/)
    .map((block) => text(block))
    .filter(Boolean)
    .map((block) => {
      const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      const [title = "", ...bodyLines] = lines;
      return {
        title: title.slice(0, 200),
        description: bodyLines.join("\n"),
      };
    })
    .filter((block) => block.title);
}

function extractPercentOff(...values) {
  for (const value of values) {
    const match = text(value).match(/(?:\b|^)(100|[1-9]?\d)\s*%/);
    if (match) return `${match[1]}% Off`;
  }
  return "";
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
  const blocks = couponTextBlocks(descriptionText);
  const codes = splitLines(firstNonEmpty(...rowValues(row, "Coupon", "Coupons", "coupon code"))).map((code) => code.toUpperCase());

  return blocks.map((block, index) => {
    const combined = `${block.title}\n${block.description}`;
    const inlineCode = combined.match(/\bcode\s*[:-]?\s*([A-Z0-9_-]{3,})/i);
    const code = codes[index] || inlineCode?.[1] || "";
    const freeShipping = /free\s+shipping/i.test(combined);
    const discountValue = extractPercentOff(block.title, block.description)
      || (freeShipping ? "Free Shipping" : "Deal");

    return {
      title: block.title,
      description: block.description || block.title,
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

function backgroundColorFromCell(cell) {
  return cell?.effectiveFormat?.backgroundColor
    || cell?.effectiveFormat?.backgroundColorStyle?.rgbColor
    || {};
}

/** Match reference importer: single-channel fill (pure green) or dominant green = service. */
function isServiceBackgroundColor(bg) {
  const color = bg && typeof bg === "object" ? bg : {};
  const keys = Object.keys(color).filter((key) => key !== "alpha" && color[key] != null);
  if (keys.length === 0) return false;

  // Reference service meta check: Object.keys(backgroundColor).length == 1
  if (keys.length === 1) return true;

  if (color.green === 1 && (!color.red || color.red === 0) && (!color.blue || color.blue === 0)) return true;

  const red = Number(color.red) || 0;
  const green = Number(color.green) || 0;
  const blue = Number(color.blue) || 0;
  return green >= 0.6 && green > red && green > blue;
}

function rowKindFromBackground(bg) {
  return isServiceBackgroundColor(bg) ? "service" : "product";
}

async function columnABackgroundColors(spreadsheetId, sheetTitle, token, dataRowCount) {
  if (dataRowCount < 1) return [];

  const range = `${quoteSheetTitle(sheetTitle)}!A2:A${dataRowCount + 1}`;
  const query = new URLSearchParams({
    includeGridData: "true",
    ranges: range,
    fields: "sheets.data.rowData.values.effectiveFormat.backgroundColor,sheets.data.rowData.values.effectiveFormat.backgroundColorStyle",
  });
  const response = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?${query.toString()}`,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  const payload = await response.json();

  if (!response.ok) {
    throw Object.assign(new Error(payload.error?.message || "Could not read Google Sheet row colors."), { status: 422 });
  }

  const rowData = payload.sheets?.[0]?.data?.[0]?.rowData || [];
  return rowData.map((row) => backgroundColorFromCell(row?.values?.[0]));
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
  const backgrounds = await columnABackgroundColors(id, title, token, valueRows.length);

  return valueRows.map((cells, index) => {
    const row = {
      __sheetRow: index + 2,
      __rowKind: rowKindFromBackground(backgrounds[index]),
    };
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
    const row = { __sheetRow: index + 2, __rowKind: "product" };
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
  const coupons = parseCoupons(row);
  const couponHighlightTitles = coupons.map((coupon) => coupon.title).join("\n");
  const couponCodes = firstNonEmpty(...rowValues(row, "Coupon", "Coupons", "coupon code"));
  const contact = rowValue(row, "contact", "Contact");
  const imageNotes = rowValue(row, "image", "Image");

  const parts = [
    sectionHtml("About Store", aboutStoreValue(row)),
    sectionHtml("More About Store", rowValue(row, "More About Store")),
    productDescriptionSection(row),
    sectionHtml("Current Coupon Highlights", couponHighlightTitles, true),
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

async function storeValuesFromRow(row, { existingLogoUrl = "" } = {}) {
  const storeCell = rowValue(row, "store_url", "Store", "store", "name", "Name");
  const name = nameFromStoreCell(storeCell);
  const affiliateUrl = extractUrl(rowValue(row, "Aff Url", "Affiliate URL", "affiliate_url", "affiliate url"));
  const explicitWebsiteUrl = extractUrl(rowValue(row, "website_url", "website", "Website", "store website", "home url", "store_url"));
  const websiteUrl = explicitWebsiteUrl || originFromUrl(affiliateUrl) || originFromUrl(extractUrl(storeCell));
  const slug = slugify(name || websiteUrl.replace(/^https?:\/\/(www\.)?/, ""));
  const titleProduct = rowValue(row, "seo_titles_product", "seo titles_product", "titles_product", "title product");
  const shortDescription = firstNonEmpty(rowValue(row, "one line below h1"), rowValue(row, "short_description"));
  const rowKind = row.__rowKind === "service" ? "service" : "product";
  const metaTitle = buildStoreMetaTitle(name);
  const metaDescription = buildStoreMetaDescription({
    storeName: name,
    phrase: titleProduct,
    kind: rowKind,
  });
  const imageInstruction = rowValue(row, "image", "Image", "logo", "Logo", "brand image", "Brand Image");
  const logoUrl = await resolveStoreLogoUrl({
    imageInstruction,
    websiteUrl,
    affiliateUrl,
    slug: slug || name,
    existingLogoUrl,
  });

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
    metaTitle,
    metaDescription,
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
  const storeCell = rowValue(row, "store_url", "Store", "store", "name", "Name");
  const previewName = nameFromStoreCell(storeCell);
  const previewAffiliate = extractUrl(rowValue(row, "Aff Url", "Affiliate URL", "affiliate_url", "affiliate url"));
  const previewWebsite = extractUrl(rowValue(row, "website_url", "website", "Website", "store website", "home url", "store_url"))
    || originFromUrl(previewAffiliate)
    || originFromUrl(extractUrl(storeCell));
  const previewSlug = slugify(previewName || previewWebsite.replace(/^https?:\/\/(www\.)?/, ""));

  const [existing] = await connection.execute(
    "SELECT id, logo_url FROM stores WHERE slug=? OR name=? LIMIT 1",
    [previewSlug, previewName],
  );
  const storeId = existing[0]?.id || null;

  const values = await storeValuesFromRow(row, { existingLogoUrl: existing[0]?.logo_url || "" });
  if (!values.name || !values.slug) throw new Error("Missing store name.");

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
  const apiRows = await rowsFromGoogleSheetsApi(options.sheetUrl);

  if (apiRows) {
    rows = apiRows;
  } else {
    const response = await fetch(csvExportUrl(options.sheetUrl));
    if (!response.ok) {
      throw Object.assign(new Error(`Could not fetch sheet CSV (${response.status}). Share the sheet, publish it as CSV, or add backend/service_account.json and share the sheet with its client_email.`), { status: 422 });
    }
    rows = rowsFromCsv(await response.text());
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
      results.push({ row: row.__sheetRow, status: "imported", kind: row.__rowKind || "product", ...result });
    } catch (error) {
      await connection.rollback();
      results.push({ row: row.__sheetRow, status: "failed", kind: row.__rowKind || "product", error: error.message });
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

export async function repairMissingStoreLogos() {
  await mkdir(LOGO_UPLOAD_DIRECTORY, { recursive: true });
  const [stores] = await db.execute(
    "SELECT id, slug, website_url, affiliate_url, logo_url FROM stores WHERE is_active = 1",
  );
  let repaired = 0;
  let present = 0;

  for (const store of stores) {
    const filename = String(store.logo_url || "").match(/\/uploads\/store-logos\/([^/?#]+)/i)?.[1];
    if (filename && existsSync(path.join(LOGO_UPLOAD_DIRECTORY, filename))) {
      present += 1;
      continue;
    }

    const localUrl = await resolveStoreLogoUrl({
      imageInstruction: "",
      websiteUrl: store.website_url,
      affiliateUrl: store.affiliate_url,
      slug: store.slug,
      existingLogoUrl: "",
    });

    if (!localUrl) {
      console.warn(`No logo source found for ${store.slug}.`);
      continue;
    }

    await db.execute("UPDATE stores SET logo_url=? WHERE id=?", [localUrl, store.id]);
    repaired += 1;
    console.log(`Repaired ${store.slug} -> ${localUrl}`);
  }

  console.log(`Store logos: ${repaired} repaired, ${present} already on disk.`);
  return repaired;
}
