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
  let response;
  try {
    response = await fetch(`${apiUrl}${path}`, {
      headers: { Authorization: authorization() },
      cache: "no-store",
    });
  } catch (error) {
    if (error?.digest === "DYNAMIC_SERVER_USAGE") throw error;
    console.error(`Unable to reach backend API at ${apiUrl}${path}:`, error);
    return null;
  }

  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Backend request failed (${response.status}).`);
  return (await response.json()).data;
}

export const getHomeCatalog = async () => (await request("/frontend/home")) || {};
export const getCategories = async () => (await request("/frontend/categories")) || [];
export const getCategory = (slug) => request(`/frontend/categories/${encodeURIComponent(slug)}`);
export const getStores = async (query = "") => (await request(`/frontend/stores${query ? `?q=${encodeURIComponent(query)}` : ""}`)) || [];
export const getStore = (slug) => request(`/frontend/stores/${encodeURIComponent(slug)}`);
export const getBlogs = async ({ category = "", query = "" } = {}) => {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (query) params.set("q", query);
  const suffix = params.toString() ? `?${params}` : "";
  return (await request(`/frontend/blogs${suffix}`)) || { posts: [], categories: [] };
};
export const getBlog = (slug) => request(`/frontend/blogs/${encodeURIComponent(slug)}`);
export const getProjects = async () => (await request("/frontend/projects")) || [];

export function backendAssetUrl(path) {
  if (!path || /^https?:\/\//i.test(path)) return path;
  return new URL(path, apiUrl.replace(/\/api\/?$/, "/")).toString();
}
