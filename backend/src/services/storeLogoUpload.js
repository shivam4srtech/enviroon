import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const MAX_REQUEST_BYTES = MAX_IMAGE_BYTES + 64 * 1024;
const uploadDirectory = fileURLToPath(new URL("../public/uploads/store-logos/", import.meta.url));

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}

function imageExtension(buffer) {
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return "jpg";
  if (buffer.length >= 6 && ["GIF87a", "GIF89a"].includes(buffer.subarray(0, 6).toString("ascii"))) return "gif";
  if (buffer.length >= 12 && buffer.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WEBP") return "webp";
  return null;
}

async function readRequest(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_REQUEST_BYTES) throw httpError(413, "Logo images must be 2 MB or smaller.");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

export async function storeUploadedLogo(request) {
  const contentType = request.get("content-type") || "";
  const boundaryMatch = contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i);
  const boundary = boundaryMatch?.[1] || boundaryMatch?.[2];
  if (!contentType.startsWith("multipart/form-data") || !boundary) throw httpError(400, "Please choose a logo image.");

  const body = await readRequest(request);
  const headerEnd = body.indexOf(Buffer.from("\r\n\r\n"));
  if (headerEnd < 0) throw httpError(400, "Invalid image upload.");

  const headers = body.subarray(0, headerEnd).toString("utf8");
  if (!/name="logo"/i.test(headers) || !/filename="[^"]+"/i.test(headers)) throw httpError(400, "Please choose a logo image.");

  const dataStart = headerEnd + 4;
  const dataEnd = body.indexOf(Buffer.from(`\r\n--${boundary}`), dataStart);
  if (dataEnd < 0) throw httpError(400, "Invalid image upload.");

  const image = body.subarray(dataStart, dataEnd);
  if (!image.length) throw httpError(400, "The selected image is empty.");
  if (image.length > MAX_IMAGE_BYTES) throw httpError(413, "Logo images must be 2 MB or smaller.");

  const extension = imageExtension(image);
  if (!extension) throw httpError(415, "Upload a PNG, JPEG, WebP, or GIF image.");

  await fs.mkdir(uploadDirectory, { recursive: true });
  const filename = `${randomUUID()}.${extension}`;
  await fs.writeFile(path.join(uploadDirectory, filename), image, { flag: "wx" });
  return `/uploads/store-logos/${filename}`;
}

export async function removeUploadedLogo(logoUrl) {
  const match = /^\/uploads\/store-logos\/([a-f0-9-]+\.(?:png|jpg|webp|gif))$/i.exec(logoUrl || "");
  if (!match) return;
  await fs.rm(path.join(uploadDirectory, match[1]), { force: true });
}
