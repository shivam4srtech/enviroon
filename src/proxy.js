import { NextResponse } from "next/server";

const storeCache = new Map();
const CACHE_TTL_MS = 120 * 1000;
const RESERVED_SUBDOMAINS = new Set(["www", "backend", "admin", "api", "static", "assets"]);

function withoutTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}

function hostnameFromUrl(value, fallback) {
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return fallback;
  }
}

const appUrl = process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
const baseDomain = (
  process.env.FRONTEND_BASE_DOMAIN ||
  process.env.NEXT_PUBLIC_FRONTEND_BASE_DOMAIN ||
  hostnameFromUrl(appUrl, "enviroon.com")
).replace(/^www\./, "");
const usesStoreSubdomains = !["localhost", "127.0.0.1", "::1"].includes(baseDomain);

const backendUrl = withoutTrailingSlash(
  process.env.BACKEND_URL ||
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    "http://localhost:4000",
);

const apiUrl = withoutTrailingSlash(
  process.env.BACKEND_API_URL ||
    process.env.NEXT_PUBLIC_BACKEND_API_URL ||
    `${backendUrl}/api`,
);

function authorization() {
  const username = process.env.BACKEND_ADMIN_USERNAME || "admin";
  const password = process.env.BACKEND_ADMIN_PASSWORD || "change-this-password";
  return `Basic ${Buffer.from(`${username}:${password}`).toString("base64")}`;
}

function cleanSlugFromPath(pathname) {
  return decodeURIComponent(pathname)
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase()
    .replace(/\s+/g, "-");
}

function removeCouponSuffix(slug) {
  const suffixPattern =
    /^(.*?)(?:-coupon|-coupons|-discount|-discount-code|-discount-codes|-promo-code|-promo-codes|-coupon-code|-coupon-codes)$/;

  const matched = slug.match(suffixPattern);
  return matched ? matched[1] : slug;
}

function storeSlugFromMainDomainPath(pathname) {
  const cleanPath = cleanSlugFromPath(pathname);
  if (!cleanPath) return "";

  const parts = cleanPath.split("/");
  if (parts[0] === "stores" && parts[1]) return removeCouponSuffix(parts[1]);

  if (parts.length === 1) return removeCouponSuffix(parts[0]);

  return "";
}

function getCachedStore(identifier) {
  const cached = storeCache.get(identifier);
  if (!cached) return null;

  if (Date.now() > cached.expiresAt) {
    storeCache.delete(identifier);
    return null;
  }

  return cached.value;
}

async function fetchStoreData(identifier) {
  const cached = getCachedStore(identifier);
  if (cached) return cached;

  const response = await fetch(`${apiUrl}/frontend/stores/${encodeURIComponent(identifier)}`, {
    headers: { Authorization: authorization() },
    cache: "no-store",
  });

  if (!response.ok) return null;

  const payload = await response.json();
  const storeData = payload?.data?.store;

  if (!storeData?.slug) return null;

  storeCache.set(identifier, {
    value: storeData,
    expiresAt: Date.now() + CACHE_TTL_MS,
  });

  return storeData;
}

function isMainDomain(hostname) {
  return hostname === baseDomain || hostname === `www.${baseDomain}`;
}

function storeSubdomainFromHost(hostname) {
  if (!hostname.endsWith(`.${baseDomain}`)) return "";

  const subdomain = hostname.slice(0, -`.${baseDomain}`.length).toLowerCase();
  if (!subdomain || RESERVED_SUBDOMAINS.has(subdomain)) return "";

  return subdomain;
}

function shouldSkip(pathname) {
  return (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    /\.(css|js|png|jpg|jpeg|gif|svg|webp|ico|woff2?|ttf|eot|map)$/i.test(pathname)
  );
}

export async function proxy(request) {
  const url = request.nextUrl.clone();
  const pathname = url.pathname;
  const hostname = (request.headers.get("host") || "").split(":")[0].toLowerCase();

  if (!hostname || shouldSkip(pathname)) {
    return NextResponse.next();
  }

  if (isMainDomain(hostname)) {
    if (!usesStoreSubdomains) return NextResponse.next();

    const possibleSlug = storeSlugFromMainDomainPath(pathname);
    if (!possibleSlug) return NextResponse.next();

    const storeData = await fetchStoreData(possibleSlug);
    if (!storeData?.slug) return NextResponse.next();

    return NextResponse.redirect(new URL(`https://${storeData.slug}.${baseDomain}/`), 301);
  }

  if (!usesStoreSubdomains) return NextResponse.next();

  const subdomain = storeSubdomainFromHost(hostname);
  if (!subdomain) return NextResponse.next();

  const storeData = await fetchStoreData(subdomain);
  if (!storeData?.slug) {
    const missingUrl = request.nextUrl.clone();
    missingUrl.pathname = "/stores/__missing_store__";
    return NextResponse.rewrite(missingUrl);
  }

  if (pathname !== "/" && pathname !== "") {
    return NextResponse.redirect(new URL(`https://${storeData.slug}.${baseDomain}/`), 301);
  }

  url.pathname = `/stores/${storeData.slug}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
