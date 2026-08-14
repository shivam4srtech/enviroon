import * as catalog from "../data/catalogRepository.js";
import { env } from "../config/env.js";

function isIpHostname(hostname) {
  return /^\d{1,3}(?:\.\d{1,3}){3}$/.test(hostname) || hostname.includes(":");
}

function assetUrl(value) {
  if (!value) return value;

  if (/^https?:\/\//i.test(value)) {
    try {
      const url = new URL(value);
      const uploadPath = url.pathname.startsWith("/uploads/");
      const insecureOrIp = url.protocol === "http:" || isIpHostname(url.hostname);
      if (uploadPath && insecureOrIp) {
        return new URL(`${url.pathname}${url.search}`, env.assetUrl).toString();
      }
    } catch {
      return value;
    }
    return value;
  }

  return new URL(value, env.assetUrl).toString();
}

function withAssetUrl(store) {
  if (!store?.logo_url) return store;
  return { ...store, logo_url: assetUrl(store.logo_url) };
}

function couponsWithAssets(coupons) {
  return coupons.map((coupon) => ({ ...coupon, logo_url: withAssetUrl({ logo_url: coupon.logo_url }).logo_url }));
}

function blogWithAssets(blog) {
  if (!blog) return blog;
  return {
    ...blog,
    featured_image_url: assetUrl(blog.featured_image_url),
    featuredImage: blog.featuredImage ? { ...blog.featuredImage, url: assetUrl(blog.featuredImage.url) } : blog.featuredImage,
    author: blog.author ? { ...blog.author, avatar: assetUrl(blog.author.avatar) } : blog.author,
  };
}

function projectWithAssets(project) {
  if (!project) return project;
  return { ...project, image_url: assetUrl(project.image_url) };
}

function notFound(message) {
  return Object.assign(new Error(message), { status: 404 });
}

export async function home(request, response) {
  const [categories, stores, coupons, blogs, projects] = await Promise.all([
    catalog.listCategories({ activeOnly: true }),
    catalog.listStores({ activeOnly: true }),
    catalog.listCoupons({ activeOnly: true }),
    catalog.listBlogs({ activeOnly: true, limit: 6 }),
    catalog.listProjects({ activeOnly: true }),
  ]);
  response.json({ data: { categories, stores: stores.map(withAssetUrl), coupons: couponsWithAssets(coupons), blogs: blogs.map(blogWithAssets), projects: projects.map(projectWithAssets) } });
}

export async function categories(request, response) {
  response.json({ data: await catalog.listCategories({ activeOnly: true }) });
}

export async function category(request, response) {
  const category = await catalog.findCategoryBySlug(request.params.slug);
  if (!category) throw notFound("Category not found.");
  const [stores, coupons] = await Promise.all([
    catalog.listStores({ category: category.slug, activeOnly: true }),
    catalog.listCoupons({ category: category.slug, activeOnly: true }),
  ]);
  response.json({ data: { category, stores: stores.map(withAssetUrl), coupons: couponsWithAssets(coupons) } });
}

export async function stores(request, response) {
  response.json({ data: (await catalog.listStores({ q: String(request.query.q || ""), activeOnly: true })).map(withAssetUrl) });
}

export async function store(request, response) {
  const summary = await catalog.findStoreBySlug(request.params.slug);
  if (!summary) throw notFound("Store not found.");
  const store = withAssetUrl({ ...summary, ...await catalog.getStore(summary.id) });
  const coupons = await catalog.listCoupons({ storeId: store.id, activeOnly: true });
  const categorySlug = store.categories?.[0]?.slug;
  const related = categorySlug
    ? (await catalog.listStores({ category: categorySlug, activeOnly: true })).filter((item) => item.id !== store.id).slice(0, 4)
    : [];
  const [popularStores, nearbyCategories, latestStores] = await Promise.all([
    catalog.listNearbyStores(store.id, 10),
    catalog.listNearbyCategories(store.categories?.[0]?.id, 10),
    catalog.listLatestStores(store.id, 10),
  ]);
  response.json({
    data: {
      store,
      coupons: couponsWithAssets(coupons),
      faqs: store.faqs.filter((faq) => faq.is_active),
      related: related.map(withAssetUrl),
      popularStores: popularStores.map(withAssetUrl),
      nearbyCategories,
      latestStores: latestStores.map(withAssetUrl),
    },
  });
}

export async function incrementTrees(request, response) {
  const summary = await catalog.findStoreBySlug(request.params.slug);
  if (!summary) throw notFound("Store not found.");
  const amount = Number(summary.trees_per_order) > 0 ? Number(summary.trees_per_order) : 10;
  const updated = await catalog.incrementStoreTrees(summary.id, amount);
  if (!updated) throw notFound("Store not found.");
  response.json({ data: { trees_planted: Number(updated.trees_planted) || 0 } });
}

export async function blogs(request, response) {
  const [posts, categories] = await Promise.all([
    catalog.listBlogs({ q: String(request.query.q || ""), category: String(request.query.category || ""), activeOnly: true }),
    catalog.listBlogCategories(),
  ]);
  response.json({ data: { posts: posts.map(blogWithAssets), categories } });
}

export async function blog(request, response) {
  const post = await catalog.findBlogBySlug(request.params.slug);
  if (!post) throw notFound("Blog not found.");
  const [recent, popular, categories] = await Promise.all([
    catalog.listBlogs({ activeOnly: true, limit: 3 }),
    catalog.listBlogs({ activeOnly: true, limit: 3 }),
    catalog.listBlogCategories(),
  ]);
  const related = (await catalog.listBlogs({ category: post.category_slug, activeOnly: true }))
    .filter((item) => item.id !== post.id)
    .slice(0, 2);
  response.json({ data: { post: blogWithAssets(post), recent: recent.map(blogWithAssets), popular: popular.map(blogWithAssets), categories, related: related.map(blogWithAssets) } });
}

export async function projects(request, response) {
  response.json({ data: (await catalog.listProjects({ activeOnly: true })).map(projectWithAssets) });
}
