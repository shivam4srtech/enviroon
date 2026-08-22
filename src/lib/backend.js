import "server-only";

function withoutTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}

const backendUrl = withoutTrailingSlash(
  process.env.BACKEND_URL ||
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    "http://localhost:4000",
);

const assetBaseUrl = withoutTrailingSlash(
  process.env.PUBLIC_ASSET_URL ||
    process.env.NEXT_PUBLIC_PUBLIC_ASSET_URL ||
    backendUrl,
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

function isIpHostname(hostname) {
  return /^\d{1,3}(?:\.\d{1,3}){3}$/.test(hostname) || hostname.includes(":");
}

export function backendAssetUrl(path) {
  if (!path) return path;

  if (/^https?:\/\//i.test(path)) {
    try {
      const url = new URL(path);
      const uploadPath = url.pathname.startsWith("/uploads/");
      const insecureOrIp = url.protocol === "http:" || isIpHostname(url.hostname);
      if (uploadPath && insecureOrIp) {
        return new URL(`${url.pathname}${url.search}`, `${assetBaseUrl}/`).toString();
      }
    } catch {
      return path;
    }
    return path;
  }

  return new URL(path, `${assetBaseUrl}/`).toString();
}

function withStoreAssets(store) {
  if (!store) return store;
  return {
    ...store,
    logo_url: backendAssetUrl(store.logo_url),
  };
}

function withCouponAssets(coupon) {
  if (!coupon) return coupon;
  return {
    ...coupon,
    logo_url: backendAssetUrl(coupon.logo_url),
  };
}

function normalizeFrontendPayload(data) {
  if (!data || typeof data !== "object") return data;

  if (Array.isArray(data)) {
    return data.map((item) => (item?.logo_url !== undefined ? withStoreAssets(item) : item));
  }

  const next = { ...data };
  if (next.store) next.store = withStoreAssets(next.store);
  if (Array.isArray(next.stores)) next.stores = next.stores.map(withStoreAssets);
  if (Array.isArray(next.related)) next.related = next.related.map(withStoreAssets);
  if (Array.isArray(next.popularStores)) next.popularStores = next.popularStores.map(withStoreAssets);
  if (Array.isArray(next.latestStores)) next.latestStores = next.latestStores.map(withStoreAssets);
  if (Array.isArray(next.coupons)) next.coupons = next.coupons.map(withCouponAssets);
  return next;
}

async function request(path, { method = "GET", cache, next } = {}) {
  let response;
  try {
    const options = {
      method,
      headers: { Authorization: authorization() },
    };

    if (cache) {
      options.cache = cache;
    } else if (method === "GET") {
      options.next = next || { revalidate: 60 };
    } else {
      options.cache = "no-store";
    }

    response = await fetch(`${apiUrl}${path}`, options);
  } catch (error) {
    if (error?.digest === "DYNAMIC_SERVER_USAGE") throw error;
    console.error(`Unable to reach backend API at ${apiUrl}${path}:`, error);
    return null;
  }

  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Backend request failed (${response.status}).`);
  return normalizeFrontendPayload((await response.json()).data);
}

export const getHomeCatalog = async () => (await request("/frontend/home")) || {};
export const getCategories = async () => (await request("/frontend/categories")) || [];
export const getCategory = (slug) => request(`/frontend/categories/${encodeURIComponent(slug)}`);
export const getStores = async (query = "") => (await request(`/frontend/stores${query ? `?q=${encodeURIComponent(query)}` : ""}`)) || [];
export const getStore = (slug) => request(`/frontend/stores/${encodeURIComponent(slug)}`);
export async function incrementStoreTrees(slug) {
  return request(`/frontend/stores/${encodeURIComponent(slug)}/trees`, { method: "POST" });
}
export const getBlogs = async ({ category = "", query = "" } = {}) => {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (query) params.set("q", query);
  const suffix = params.toString() ? `?${params}` : "";
  return (await request(`/frontend/blogs${suffix}`)) || { posts: [], categories: [] };
};
export const getBlog = (slug) => request(`/frontend/blogs/${encodeURIComponent(slug)}`);
export const getProjects = async () => (await request("/frontend/projects")) || [];

export async function getSitemapCatalog() {
  const sitemapCache = { next: { revalidate: 60, tags: ["sitemap"] } };
  const [stores, categories, blogs] = await Promise.all([
    request("/frontend/stores", sitemapCache),
    request("/frontend/categories", sitemapCache),
    request("/frontend/blogs", sitemapCache),
  ]);

  return {
    stores: stores || [],
    categories: categories || [],
    blogs: blogs || { posts: [], categories: [] },
  };
}
