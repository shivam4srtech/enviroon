import * as catalog from "../data/catalogRepository.js";
import { env } from "../config/env.js";

function withAssetUrl(store) {
  if (!store?.logo_url || /^https?:\/\//i.test(store.logo_url)) return store;
  return { ...store, logo_url: new URL(store.logo_url, env.appUrl).toString() };
}

function couponsWithAssets(coupons) {
  return coupons.map((coupon) => ({ ...coupon, logo_url: withAssetUrl({ logo_url: coupon.logo_url }).logo_url }));
}

function notFound(message) {
  return Object.assign(new Error(message), { status: 404 });
}

export async function home(request, response) {
  const [categories, stores, coupons] = await Promise.all([
    catalog.listCategories({ activeOnly: true }),
    catalog.listStores({ activeOnly: true }),
    catalog.listCoupons({ activeOnly: true }),
  ]);
  response.json({ data: { categories, stores: stores.map(withAssetUrl), coupons: couponsWithAssets(coupons) } });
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
  response.json({ data: { store, coupons: couponsWithAssets(coupons), faqs: store.faqs.filter((faq) => faq.is_active), related: related.map(withAssetUrl) } });
}
