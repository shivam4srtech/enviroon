import * as catalog from "../data/catalogRepository.js";
import { blogInput, categoryInput, couponInput, projectInput, storeFaqInput, storeInput } from "../validation/catalog.js";
import {
  removeUploadedBlogImage,
  removeUploadedLogo,
  removeUploadedProjectImage,
  storeUploadedBlogImage,
  storeUploadedLogo,
  storeUploadedProjectImage,
} from "../services/storeLogoUpload.js";
import { importStoresFromSheet } from "../services/sheetImporter.js";
import { revalidateFrontendSitemap } from "../services/frontendRevalidation.js";

const definitions = {
  categories: { singular: "Category", input: categoryInput, list: catalog.listCategories, get: catalog.getCategory, save: catalog.saveCategory, remove: catalog.deleteCategory },
  stores: { singular: "Store", input: storeInput, list: catalog.listStores, get: catalog.getStore, save: catalog.saveStore, remove: catalog.deleteStore },
  coupons: { singular: "Coupon", input: couponInput, list: catalog.listCoupons, get: catalog.getCoupon, save: catalog.saveCoupon, remove: catalog.deleteCoupon },
  blogs: { singular: "Blog", input: blogInput, list: catalog.listBlogs, get: catalog.getBlog, save: catalog.saveBlog, remove: catalog.deleteBlog },
  projects: { singular: "Project", input: projectInput, list: catalog.listProjects, get: catalog.getProject, save: catalog.saveProject, remove: catalog.deleteProject },
};

function definition(resource) {
  const item = definitions[resource];
  if (!item) throw Object.assign(new Error("Unknown resource."), { status: 404 });
  return item;
}

async function formOptions(resource) {
  if (resource === "stores") return { categories: await catalog.listCategories() };
  if (resource === "coupons") return { stores: await catalog.listStores() };
  return {};
}

export async function dashboard(request, response) {
  const [counts, stores] = await Promise.all([
    catalog.dashboardCounts(),
    catalog.listStores(),
  ]);
  response.render("admin/dashboard", { title: "Admin", counts, stores });
}

export async function importForm(request, response) {
  response.render("admin/import", {
    title: "Import Stores",
    values: {},
    summary: null,
  });
}

export async function importSheet(request, response) {
  const values = {
    sheetUrl: String(request.body.sheetUrl || ""),
    rows: String(request.body.rows || ""),
    from: String(request.body.from || ""),
    to: String(request.body.to || ""),
    limit: String(request.body.limit || ""),
    replaceCoupons: request.body.replaceCoupons === "on",
  };

  const summary = await importStoresFromSheet(values);
  revalidateFrontendSitemap();
  response.render("admin/import", {
    title: "Import Stores",
    values,
    summary,
  });
}

export async function list(request, response) {
  const config = definition(request.params.resource);
  const resource = request.params.resource;
  const selectedStoreId = resource === "coupons" ? Number(request.query.storeId) || null : null;
  const records = await config.list(selectedStoreId ? { storeId: selectedStoreId } : undefined);
  const stores = resource === "coupons" ? await catalog.listStores() : [];
  response.render("admin/list", {
    title: config.singular,
    resource,
    records,
    stores,
    selectedStoreId,
  });
}

export async function createForm(request, response) {
  const config = definition(request.params.resource);
  const resource = request.params.resource;
  const record = resource === "coupons" && request.query.storeId
    ? { storeId: Number(request.query.storeId) || null }
    : {};
  response.render("admin/form", { title: `New ${config.singular}`, resource, record, errors: {}, relatedCoupons: [], returnTo: String(request.query.returnTo || ""), ...await formOptions(resource) });
}

export async function editForm(request, response) {
  const config = definition(request.params.resource);
  const record = await config.get(request.params.id);
  if (!record) throw Object.assign(new Error(`${config.singular} not found.`), { status: 404 });
  const resource = request.params.resource;
  const relatedCoupons = resource === "stores"
    ? await catalog.listCoupons({ storeId: record.id })
    : [];
  const relatedFaqs = resource === "stores" ? record.faqs : [];
  response.render("admin/form", { title: `Edit ${config.singular}`, resource, record, errors: {}, relatedCoupons, relatedFaqs, returnTo: String(request.query.returnTo || ""), ...await formOptions(resource) });
}

export async function save(request, response) {
  const config = definition(request.params.resource);
  const { values, errors } = config.input(request.body);
  if (Object.keys(errors).length) {
    const relatedCoupons = request.params.resource === "stores" && request.params.id
      ? await catalog.listCoupons({ storeId: request.params.id })
      : [];
    const relatedFaqs = request.params.resource === "stores" && request.params.id
      ? await catalog.listStoreFaqs(request.params.id)
      : [];
    return response.status(422).render("admin/form", { title: request.params.id ? `Edit ${config.singular}` : `New ${config.singular}`, resource: request.params.resource, record: { ...values, id: request.params.id }, errors, relatedCoupons, relatedFaqs, returnTo: String(request.body.returnTo || ""), ...await formOptions(request.params.resource) });
  }
  const savedId = await config.save(request.params.id || null, values);
  if (request.params.resource === "stores") {
    const savedStore = await catalog.getStore(savedId);
    revalidateFrontendSitemap({ slug: savedStore?.slug });
  } else if (["categories", "blogs"].includes(request.params.resource)) {
    revalidateFrontendSitemap();
  }
  if (typeof request.body.returnTo === "string" && request.body.returnTo.startsWith("/admin/")) {
    return response.redirect(request.body.returnTo);
  }
  if (request.params.resource === "stores" && !request.params.id) {
    return response.redirect(`/admin/stores/${savedId}/edit?created=1`);
  }
  response.redirect(`/admin/${request.params.resource}?saved=1`);
}

export async function remove(request, response) {
  const store = request.params.resource === "stores" ? await catalog.getStore(request.params.id) : null;
  await definition(request.params.resource).remove(request.params.id);
  if (store) {
    await removeUploadedLogo(store.logo_url);
    revalidateFrontendSitemap({ slug: store.slug });
  } else if (["categories", "blogs"].includes(request.params.resource)) {
    revalidateFrontendSitemap();
  }
  response.redirect(`/admin/${request.params.resource}?deleted=1`);
}

export async function uploadStoreLogo(request, response) {
  const store = await catalog.getStore(request.params.id);
  if (!store) throw Object.assign(new Error("Store not found."), { status: 404 });

  const logoUrl = await storeUploadedLogo(request);
  try {
    await catalog.updateStoreLogo(store.id, logoUrl);
  } catch (error) {
    await removeUploadedLogo(logoUrl);
    throw error;
  }
  await removeUploadedLogo(store.logo_url);
  response.redirect(`/admin/stores/${store.id}/edit?logoUpdated=1`);
}

export async function removeStoreLogo(request, response) {
  const store = await catalog.getStore(request.params.id);
  if (!store) throw Object.assign(new Error("Store not found."), { status: 404 });
  await catalog.updateStoreLogo(store.id, null);
  await removeUploadedLogo(store.logo_url);
  response.redirect(`/admin/stores/${store.id}/edit?logoRemoved=1`);
}

export async function uploadBlogImage(request, response) {
  const blog = await catalog.getBlog(request.params.id);
  if (!blog) throw Object.assign(new Error("Blog not found."), { status: 404 });

  const imageUrl = await storeUploadedBlogImage(request);
  try {
    await catalog.updateBlogImage(blog.id, imageUrl);
  } catch (error) {
    await removeUploadedBlogImage(imageUrl);
    throw error;
  }
  await removeUploadedBlogImage(blog.featured_image_url);
  response.redirect(`/admin/blogs/${blog.id}/edit?imageUpdated=1`);
}

export async function removeBlogImage(request, response) {
  const blog = await catalog.getBlog(request.params.id);
  if (!blog) throw Object.assign(new Error("Blog not found."), { status: 404 });
  await catalog.updateBlogImage(blog.id, null);
  await removeUploadedBlogImage(blog.featured_image_url);
  response.redirect(`/admin/blogs/${blog.id}/edit?imageRemoved=1`);
}

export async function uploadProjectImage(request, response) {
  const project = await catalog.getProject(request.params.id);
  if (!project) throw Object.assign(new Error("Project not found."), { status: 404 });

  const imageUrl = await storeUploadedProjectImage(request);
  try {
    await catalog.updateProjectImage(project.id, imageUrl);
  } catch (error) {
    await removeUploadedProjectImage(imageUrl);
    throw error;
  }
  await removeUploadedProjectImage(project.image_url);
  response.redirect(`/admin/projects/${project.id}/edit?imageUpdated=1`);
}

export async function removeProjectImage(request, response) {
  const project = await catalog.getProject(request.params.id);
  if (!project) throw Object.assign(new Error("Project not found."), { status: 404 });
  await catalog.updateProjectImage(project.id, null);
  await removeUploadedProjectImage(project.image_url);
  response.redirect(`/admin/projects/${project.id}/edit?imageRemoved=1`);
}

export async function saveStoreFaq(request, response) {
  const store = await catalog.getStore(request.params.id);
  if (!store) throw Object.assign(new Error("Store not found."), { status: 404 });
  const { values, errors } = storeFaqInput(request.body);
  if (Object.keys(errors).length) {
    const error = Object.assign(new Error(Object.values(errors)[0]), { status: 422 });
    throw error;
  }
  await catalog.saveStoreFaq(store.id, request.params.faqId || null, values);
  response.redirect(`/admin/stores/${store.id}/edit?faqSaved=1#store-faqs`);
}

export async function removeStoreFaq(request, response) {
  const store = await catalog.getStore(request.params.id);
  if (!store) throw Object.assign(new Error("Store not found."), { status: 404 });
  await catalog.deleteStoreFaq(store.id, request.params.faqId);
  response.redirect(`/admin/stores/${store.id}/edit?faqDeleted=1#store-faqs`);
}
