import * as catalog from "../data/catalogRepository.js";
import { blogInput, categoryInput, couponInput, projectInput, storeInput } from "../validation/catalog.js";

const resources = {
  categories: { list: catalog.listCategories, get: catalog.getCategory, save: catalog.saveCategory, remove: catalog.deleteCategory, input: categoryInput },
  stores: { list: catalog.listStores, get: catalog.getStore, save: catalog.saveStore, remove: catalog.deleteStore, input: storeInput },
  coupons: { list: catalog.listCoupons, get: catalog.getCoupon, save: catalog.saveCoupon, remove: catalog.deleteCoupon, input: couponInput },
  blogs: { list: catalog.listBlogs, get: catalog.getBlog, save: catalog.saveBlog, remove: catalog.deleteBlog, input: blogInput },
  projects: { list: catalog.listProjects, get: catalog.getProject, save: catalog.saveProject, remove: catalog.deleteProject, input: projectInput },
};

function resource(name) {
  if (!resources[name]) throw Object.assign(new Error("Unknown API resource."), { status: 404 });
  return resources[name];
}

export async function list(request, response) {
  const options = { q: request.query.q, category: request.query.category, storeId: request.query.storeId, activeOnly: request.query.active === "1" };
  response.json({ data: await resource(request.params.resource).list(options) });
}

export async function get(request, response) {
  const record = await resource(request.params.resource).get(request.params.id);
  if (!record) throw Object.assign(new Error("Record not found."), { status: 404 });
  response.json({ data: record });
}

export async function save(request, response) {
  const config = resource(request.params.resource);
  const { values, errors } = config.input(request.body);
  if (Object.keys(errors).length) return response.status(422).json({ errors });
  const id = await config.save(request.params.id || null, values);
  response.status(request.params.id ? 200 : 201).json({ data: await config.get(id) });
}

export async function remove(request, response) {
  await resource(request.params.resource).remove(request.params.id);
  response.status(204).end();
}
