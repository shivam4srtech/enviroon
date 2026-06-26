import "server-only";

function withoutTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}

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

async function request(path) {
  const response = await fetch(`${apiUrl}${path}`, {
    headers: { Authorization: authorization() },
    cache: "no-store",
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Backend request failed (${response.status}).`);
  return (await response.json()).data;
}

export const getHomeCatalog = () => request("/frontend/home");
export const getCategories = () => request("/frontend/categories");
export const getCategory = (slug) => request(`/frontend/categories/${encodeURIComponent(slug)}`);
export const getStores = (query = "") => request(`/frontend/stores${query ? `?q=${encodeURIComponent(query)}` : ""}`);
export const getStore = (slug) => request(`/frontend/stores/${encodeURIComponent(slug)}`);

export function backendAssetUrl(path) {
  if (!path || /^https?:\/\//i.test(path)) return path;
  return new URL(path, apiUrl.replace(/\/api\/?$/, "/")).toString();
}
