import { getSitemapCatalog } from "@/lib/backend";
import { siteUrl } from "@/lib/site";
import { storeSubdomainUrl } from "@/lib/storeUrls";

export const revalidate = 60;

function lastModified(value) {
  if (!value) return undefined;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function absoluteUrl(path) {
  if (/^https?:\/\//i.test(path)) return path;
  return new URL(path, `${siteUrl}/`).toString();
}

function entry(url, updatedAt) {
  const item = { url: absoluteUrl(url) };
  const modified = lastModified(updatedAt);
  if (modified) item.lastModified = modified;
  return item;
}

export default async function sitemap() {
  let stores = [];
  let categories = [];
  let blogs = { posts: [], categories: [] };

  try {
    const catalog = await getSitemapCatalog();
    stores = catalog.stores;
    categories = catalog.categories;
    blogs = catalog.blogs;
  } catch (error) {
    if (error?.digest === "DYNAMIC_SERVER_USAGE") throw error;
    console.error("Sitemap catalog fetch failed:", error);
  }

  const staticPages = [
    "/",
    "/stores",
    "/store-category",
    "/blogs",
    "/our-project",
    "/contact",
  ].map((path) => entry(path));

  const storePages = (Array.isArray(stores) ? stores : [])
    .filter((store) => store?.slug)
    .map((store) => entry(storeSubdomainUrl(store.slug), store.updated_at));

  const categoryPages = (Array.isArray(categories) ? categories : [])
    .filter((category) => category?.slug)
    .map((category) => entry(`/category/${category.slug}`, category.updated_at));

  const blogPosts = Array.isArray(blogs?.posts) ? blogs.posts : [];
  const blogPages = blogPosts
    .filter((post) => post?.slug)
    .map((post) => entry(`/blog/${post.slug}`, post.updated_at || post.published_at));

  const seenCategories = new Set();
  const blogCategoryPages = [
    ...(Array.isArray(blogs?.categories) ? blogs.categories : []),
    ...blogPosts.map((post) => post.category).filter(Boolean),
  ]
    .filter((category) => {
      if (!category?.slug || seenCategories.has(category.slug)) return false;
      seenCategories.add(category.slug);
      return true;
    })
    .map((category) => entry(`/blogs/${category.slug}`));

  return [...staticPages, ...categoryPages, ...blogPages, ...blogCategoryPages, ...storePages];
}
