import { toSlug } from "../utils/slug.js";

const text = (value) => typeof value === "string" ? value.trim() : "";
const nullable = (value) => text(value) || null;
const flag = (value) => value === true || value === "1" || value === "on";
const number = (value, fallback = 0) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const nullableNumber = (value) => value === "" || value === null || value === undefined ? null : number(value, null);
const ids = (value) => (Array.isArray(value) ? value : value ? [value] : []).map(Number).filter(Number.isInteger);
const PAYMENT_METHODS = new Set(["visa", "mastercard", "amex", "paypal", "apple-pay", "google-pay"]);
const selections = (value, allowed) => (Array.isArray(value) ? value : value ? [value] : []).filter((item) => allowed.has(item));

function required(values, fields) {
  const errors = {};
  for (const field of fields) if (!values[field]) errors[field] = `${field} is required.`;
  return errors;
}

export function categoryInput(body) {
  const values = {
    name: text(body.name), slug: toSlug(body.slug || body.name), description: nullable(body.description),
    icon: nullable(body.icon), color: nullable(body.color), sortOrder: number(body.sortOrder), isActive: flag(body.isActive),
  };
  return { values, errors: required(values, ["name", "slug"]) };
}

export function storeInput(body) {
  const values = {
    name: text(body.name), slug: toSlug(body.slug || body.name), shortDescription: nullable(body.shortDescription), description: nullable(body.description),
    websiteUrl: nullable(body.websiteUrl), affiliateUrl: nullable(body.affiliateUrl), logoUrl: nullable(body.logoUrl),
    establishedYear: nullableNumber(body.establishedYear), headquarters: nullable(body.headquarters),
    paymentMethods: selections(body.paymentMethods, PAYMENT_METHODS), rating: number(body.rating),
    reviewCount: number(body.reviewCount), treesPlanted: number(body.treesPlanted), treesPerOrder: number(body.treesPerOrder, 10),
    verificationFrequency: nullable(body.verificationFrequency), verificationNote: nullable(body.verificationNote),
    aboutUpdatedAt: nullable(body.aboutUpdatedAt), metaTitle: nullable(body.metaTitle), metaDescription: nullable(body.metaDescription),
    isFeatured: flag(body.isFeatured),
    isActive: flag(body.isActive), categoryIds: ids(body.categoryIds),
  };
  const errors = required(values, ["name", "slug"]);
  if (values.websiteUrl && !/^https?:\/\//i.test(values.websiteUrl)) errors.websiteUrl = "Use a complete http(s) URL.";
  if (values.establishedYear && (values.establishedYear < 1000 || values.establishedYear > new Date().getFullYear())) errors.establishedYear = "Enter a valid year.";
  if (values.rating < 0 || values.rating > 5) errors.rating = "Rating must be between 0 and 5.";
  if (values.reviewCount < 0 || values.treesPlanted < 0 || values.treesPerOrder < 0) errors.form = "Store metrics cannot be negative.";
  if (values.metaTitle && values.metaTitle.length > 190) errors.metaTitle = "Meta title must be 190 characters or fewer.";
  if (values.metaDescription && values.metaDescription.length > 500) errors.metaDescription = "Meta description must be 500 characters or fewer.";
  return { values, errors };
}

export function couponInput(body) {
  const values = {
    storeId: number(body.storeId, null), title: text(body.title),
    description: nullable(body.description), code: nullable(body.code), couponType: text(body.couponType) || "code",
    discountValue: nullable(body.discountValue), minimumSpend: nullable(body.minimumSpend), terms: nullable(body.terms),
    startsAt: nullable(body.startsAt), endsAt: nullable(body.endsAt), status: text(body.status) || "draft", isFeatured: flag(body.isFeatured),
  };
  const errors = required(values, ["storeId", "title"]);
  if (!['code', 'deal'].includes(values.couponType)) errors.couponType = "Invalid coupon type.";
  if (!['draft', 'active', 'expired'].includes(values.status)) errors.status = "Invalid status.";
  return { values, errors };
}

export function storeFaqInput(body) {
  const values = {
    question: text(body.question),
    answer: text(body.answer),
    sortOrder: number(body.sortOrder),
    isActive: flag(body.isActive),
  };
  const errors = required(values, ["question", "answer"]);
  if (values.question.length > 500) errors.question = "Question must be 500 characters or fewer.";
  return { values, errors };
}

export function blogInput(body) {
  const values = {
    title: text(body.title),
    slug: toSlug(body.slug || body.title),
    excerpt: nullable(body.excerpt),
    content: nullable(body.content),
    categoryName: nullable(body.categoryName),
    categorySlug: toSlug(body.categorySlug || body.categoryName),
    tags: text(body.tags).split(",").map((tag) => tag.trim()).filter(Boolean),
    authorName: nullable(body.authorName),
    authorAvatar: nullable(body.authorAvatar),
    authorBio: nullable(body.authorBio),
    featuredImageUrl: nullable(body.featuredImageUrl),
    featuredImageAlt: nullable(body.featuredImageAlt),
    readingTime: nullable(body.readingTime),
    publishedAt: nullable(body.publishedAt),
    isFeatured: flag(body.isFeatured),
    isActive: flag(body.isActive),
  };
  const errors = required(values, ["title", "slug"]);
  if (values.featuredImageUrl && !/^https?:\/\//i.test(values.featuredImageUrl)) errors.featuredImageUrl = "Use a complete http(s) URL.";
  if (values.authorAvatar && !/^https?:\/\//i.test(values.authorAvatar)) errors.authorAvatar = "Use a complete http(s) URL.";
  return { values, errors };
}

export function projectInput(body) {
  const values = {
    region: text(body.region),
    slug: toSlug(body.slug || body.region),
    forestType: text(body.forestType),
    species: nullable(body.species),
    plantedCount: number(body.plantedCount),
    targetCount: number(body.targetCount),
    status: nullable(body.status),
    imageUrl: nullable(body.imageUrl),
    imageAlt: nullable(body.imageAlt),
    co2Potential: nullable(body.co2Potential),
    localJobs: nullable(body.localJobs),
    sortOrder: number(body.sortOrder),
    isActive: flag(body.isActive),
  };
  const errors = required(values, ["region", "slug", "forestType"]);
  if (values.plantedCount < 0 || values.targetCount < 0) errors.form = "Project metrics cannot be negative.";
  if (values.imageUrl && !/^https?:\/\//i.test(values.imageUrl)) errors.imageUrl = "Use a complete http(s) URL.";
  return { values, errors };
}
