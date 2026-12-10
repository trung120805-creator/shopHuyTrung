import { supabase } from "../lib/supabase.js";

const SELECT_PRODUCT =
  "id, name, price, image_url, description, stock, category_id, categories(name)";

function formatProduct(row) {
  return {
    id: row.id,
    name: row.name,
    price: row.price,
    image: row.image_url ?? "",
    description: row.description ?? "",
    stock: row.stock,
    categoryId: row.category_id,
    category: row.categories?.name ?? "",
  };
}

function normalizeText(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

const ORDER_BY = {
  newest: { column: "id", ascending: false },
  price_asc: { column: "price", ascending: true },
  price_desc: { column: "price", ascending: false },
};

export async function findAll({
  keyword,
  categoryId,
  sort = "newest",
  page = 1,
  limit = 12,
}) {
  const order = ORDER_BY[sort] || ORDER_BY.newest;
  let query = supabase
    .from("products")
    .select(SELECT_PRODUCT)
    .order(order.column, { ascending: order.ascending });

  if (categoryId) {
    query = query.eq("category_id", categoryId);
  }

  const { data, error } = await query;
  if (error) throw error;

  let filtered = data.map(formatProduct);
  if (keyword) {
    const kw = normalizeText(keyword);
    filtered = filtered.filter((p) => normalizeText(p.name).includes(kw));
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const offset = (page - 1) * limit;
  const items = filtered.slice(offset, offset + limit);

  return { items, total, page, totalPages };
}

export async function findById(id) {
  const { data, error } = await supabase
    .from("products")
    .select(SELECT_PRODUCT)
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data ? formatProduct(data) : undefined;
}

export async function create(data) {
  const { data: created, error } = await supabase
    .from("products")
    .insert({
      name: data.name,
      price: data.price,
      image_url: data.image || null,
      description: data.description,
      stock: data.stock,
      category_id: data.categoryId,
    })
    .select(SELECT_PRODUCT)
    .single();

  if (error) throw error;
  return formatProduct(created);
}

export async function update(id, data) {
  const { data: updated, error } = await supabase
    .from("products")
    .update({
      name: data.name,
      price: data.price,
      image_url: data.image || null,
      description: data.description,
      stock: data.stock,
      category_id: data.categoryId,
    })
    .eq("id", id)
    .select(SELECT_PRODUCT)
    .maybeSingle();

  if (error) throw error;
  return updated ? formatProduct(updated) : undefined;
}

export async function updateStock(id, stock) {
  const { data: updated, error } = await supabase
    .from("products")
    .update({ stock })
    .eq("id", id)
    .select(SELECT_PRODUCT)
    .maybeSingle();

  if (error) throw error;
  return updated ? formatProduct(updated) : undefined;
}

export async function remove(id) {
  const { data, error } = await supabase
    .from("products")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) throw error;
  return Boolean(data);
}
