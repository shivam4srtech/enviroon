import { db } from "../config/db.js";

const categorySelect = `
  SELECT c.*,
    COUNT(DISTINCT sc.store_id) AS store_count,
    COUNT(DISTINCT CASE WHEN cp.status = 'active' AND (cp.ends_at IS NULL OR cp.ends_at >= CURDATE()) THEN cp.id END) AS coupon_count,
    (SELECT COALESCE(SUM(s2.trees_planted), 0) FROM store_categories sc2 JOIN stores s2 ON s2.id=sc2.store_id WHERE sc2.category_id=c.id AND s2.is_active=1) AS trees_planted
  FROM categories c
  LEFT JOIN store_categories sc ON sc.category_id = c.id
  LEFT JOIN coupons cp ON cp.store_id = sc.store_id
`;

const storeSelect = `
  SELECT s.*,
    GROUP_CONCAT(DISTINCT c.name ORDER BY c.name SEPARATOR ', ') AS category_names,
    COUNT(DISTINCT CASE WHEN cp.status = 'active' AND (cp.ends_at IS NULL OR cp.ends_at >= CURDATE()) THEN cp.id END) AS coupon_count,
    MAX(CASE WHEN cp.status='active' THEN cp.discount_value END) AS top_discount
  FROM stores s
  LEFT JOIN store_categories sc ON sc.store_id = s.id
  LEFT JOIN categories c ON c.id = sc.category_id
  LEFT JOIN coupons cp ON cp.store_id = s.id
`;

export async function listCategories({ activeOnly = false } = {}) {
  const where = activeOnly ? "WHERE c.is_active = 1" : "";
  const [rows] = await db.query(`${categorySelect} ${where} GROUP BY c.id ORDER BY c.sort_order, c.name`);
  return rows;
}

export async function findCategoryBySlug(slug) {
  const [rows] = await db.execute(`${categorySelect} WHERE c.slug = ? AND c.is_active = 1 GROUP BY c.id`, [slug]);
  return rows[0] || null;
}

export async function getCategory(id) {
  const [rows] = await db.execute("SELECT * FROM categories WHERE id = ?", [id]);
  return rows[0] || null;
}

export async function saveCategory(id, values) {
  if (id) {
    await db.execute(
      `UPDATE categories SET name=?, slug=?, description=?, icon=?, color=?, sort_order=?, is_active=? WHERE id=?`,
      [values.name, values.slug, values.description, values.icon, values.color, values.sortOrder, values.isActive, id]
    );
    return id;
  }
  const [result] = await db.execute(
    `INSERT INTO categories (name, slug, description, icon, color, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [values.name, values.slug, values.description, values.icon, values.color, values.sortOrder, values.isActive]
  );
  return result.insertId;
}

export async function deleteCategory(id) {
  await db.execute("DELETE FROM categories WHERE id = ?", [id]);
}

export async function listStores({ q = "", category = "", activeOnly = false } = {}) {
  const conditions = [];
  const params = [];
  if (activeOnly) conditions.push("s.is_active = 1");
  if (q) {
    conditions.push("(s.name LIKE ? OR s.description LIKE ?)");
    params.push(`%${q}%`, `%${q}%`);
  }
  if (category) {
    conditions.push("EXISTS (SELECT 1 FROM store_categories fsc JOIN categories fc ON fc.id=fsc.category_id WHERE fsc.store_id=s.id AND fc.slug=?)");
    params.push(category);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const [rows] = await db.execute(`${storeSelect} ${where} GROUP BY s.id ORDER BY s.is_featured DESC, s.name`, params);
  return rows;
}

export async function findStoreBySlug(slug) {
  const [rows] = await db.execute(`${storeSelect} WHERE s.slug = ? AND s.is_active = 1 GROUP BY s.id`, [slug]);
  return rows[0] || null;
}

export async function getStore(id) {
  const [rows] = await db.execute("SELECT * FROM stores WHERE id = ?", [id]);
  if (!rows[0]) return null;
  const [categories] = await db.execute("SELECT c.id, c.name, c.slug FROM store_categories sc JOIN categories c ON c.id=sc.category_id WHERE sc.store_id = ? ORDER BY c.sort_order, c.name", [id]);
  const faqs = await listStoreFaqs(id);
  let paymentMethods = rows[0].payment_methods || [];
  if (typeof paymentMethods === "string") {
    try { paymentMethods = JSON.parse(paymentMethods); } catch { paymentMethods = []; }
  }
  return { ...rows[0], paymentMethods, faqs, categories, categoryIds: categories.map((item) => item.id) };
}

export async function saveStore(id, values) {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    let storeId = id;
    const params = [values.name, values.slug, values.shortDescription, values.description, values.websiteUrl, values.affiliateUrl, values.logoUrl, values.establishedYear, values.headquarters, JSON.stringify(values.paymentMethods), values.rating, values.reviewCount, values.treesPlanted, values.treesPerOrder, values.verificationFrequency, values.verificationNote, values.aboutUpdatedAt, values.metaTitle, values.metaDescription, values.isFeatured, values.isActive];
    if (storeId) {
      await connection.execute(`UPDATE stores SET name=?, slug=?, short_description=?, description=?, website_url=?, affiliate_url=?, logo_url=?, established_year=?, headquarters=?, payment_methods=?, rating=?, review_count=?, trees_planted=?, trees_per_order=?, verification_frequency=?, verification_note=?, about_updated_at=?, meta_title=?, meta_description=?, is_featured=?, is_active=? WHERE id=?`, [...params, storeId]);
    } else {
      const [result] = await connection.execute(`INSERT INTO stores (name, slug, short_description, description, website_url, affiliate_url, logo_url, established_year, headquarters, payment_methods, rating, review_count, trees_planted, trees_per_order, verification_frequency, verification_note, about_updated_at, meta_title, meta_description, is_featured, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, params);
      storeId = result.insertId;
    }
    await connection.execute("DELETE FROM store_categories WHERE store_id = ?", [storeId]);
    for (const categoryId of values.categoryIds) {
      await connection.execute("INSERT INTO store_categories (store_id, category_id) VALUES (?, ?)", [storeId, categoryId]);
    }
    await connection.commit();
    return storeId;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function deleteStore(id) {
  await db.execute("DELETE FROM stores WHERE id = ?", [id]);
}

export async function updateStoreLogo(id, logoUrl) {
  await db.execute("UPDATE stores SET logo_url = ? WHERE id = ?", [logoUrl, id]);
}

export async function listStoreFaqs(storeId, { activeOnly = false } = {}) {
  const active = activeOnly ? "AND is_active = 1" : "";
  const [rows] = await db.execute(`SELECT * FROM store_faqs WHERE store_id = ? ${active} ORDER BY sort_order, id`, [storeId]);
  return rows;
}

export async function saveStoreFaq(storeId, faqId, values) {
  if (faqId) {
    const [result] = await db.execute(
      "UPDATE store_faqs SET question=?, answer=?, sort_order=?, is_active=? WHERE id=? AND store_id=?",
      [values.question, values.answer, values.sortOrder, values.isActive, faqId, storeId]
    );
    if (!result.affectedRows) throw Object.assign(new Error("FAQ not found."), { status: 404 });
    return faqId;
  }
  const [result] = await db.execute(
    "INSERT INTO store_faqs (store_id, question, answer, sort_order, is_active) VALUES (?, ?, ?, ?, ?)",
    [storeId, values.question, values.answer, values.sortOrder, values.isActive]
  );
  return result.insertId;
}

export async function deleteStoreFaq(storeId, faqId) {
  const [result] = await db.execute("DELETE FROM store_faqs WHERE id=? AND store_id=?", [faqId, storeId]);
  if (!result.affectedRows) throw Object.assign(new Error("FAQ not found."), { status: 404 });
}

export async function listCoupons({ storeId, category, q = "", activeOnly = false } = {}) {
  const conditions = [];
  const params = [];
  if (storeId) { conditions.push("cp.store_id = ?"); params.push(storeId); }
  if (category) { conditions.push("EXISTS (SELECT 1 FROM store_categories sc JOIN categories c ON c.id=sc.category_id WHERE sc.store_id=s.id AND c.slug=?)"); params.push(category); }
  if (q) { conditions.push("(cp.title LIKE ? OR cp.code LIKE ? OR s.name LIKE ?)"); params.push(`%${q}%`, `%${q}%`, `%${q}%`); }
  if (activeOnly) conditions.push("cp.status='active' AND (cp.starts_at IS NULL OR cp.starts_at <= NOW()) AND (cp.ends_at IS NULL OR cp.ends_at >= NOW()) AND s.is_active=1");
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const [rows] = await db.execute(`SELECT cp.*, s.name AS store_name, s.slug AS store_slug, s.logo_url, s.affiliate_url, s.website_url FROM coupons cp JOIN stores s ON s.id=cp.store_id ${where} ORDER BY cp.is_featured DESC, cp.ends_at IS NULL, cp.ends_at, cp.created_at DESC`, params);
  return rows;
}

export async function getCoupon(id) {
  const [rows] = await db.execute("SELECT * FROM coupons WHERE id = ?", [id]);
  return rows[0] || null;
}

export async function saveCoupon(id, values) {
  const params = [values.storeId, values.title, values.description, values.code, values.couponType, values.discountValue, values.minimumSpend, values.terms, values.startsAt, values.endsAt, values.status, values.isFeatured];
  if (id) {
    await db.execute(`UPDATE coupons SET store_id=?, title=?, description=?, code=?, coupon_type=?, discount_value=?, minimum_spend=?, terms=?, starts_at=?, ends_at=?, status=?, is_featured=? WHERE id=?`, [...params, id]);
    return id;
  }
  const [result] = await db.execute(`INSERT INTO coupons (store_id, title, description, code, coupon_type, discount_value, minimum_spend, terms, starts_at, ends_at, status, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, params);
  return result.insertId;
}

export async function deleteCoupon(id) {
  await db.execute("DELETE FROM coupons WHERE id = ?", [id]);
}

export async function dashboardCounts() {
  const [rows] = await db.query(`SELECT (SELECT COUNT(*) FROM categories) categories, (SELECT COUNT(*) FROM stores) stores, (SELECT COUNT(*) FROM coupons) coupons`);
  return rows[0];
}
