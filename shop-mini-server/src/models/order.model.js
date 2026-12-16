import { supabase } from "../lib/supabase.js";

const vnFormatter = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Ho_Chi_Minh",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function formatVietnamTime(value) {
  if (!value) return value;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return `${vnFormatter.format(date).replace(" ", "T")}+07:00`;
}

function formatOrder(row) {
  return {
    id: row.id,
    userId: row.user_id,
    customerName: row.customer_name,
    phone: row.phone,
    address: row.address,
    total: row.total,
    status: row.status,
    createdAt: formatVietnamTime(row.created_at),
    items: (row.order_items ?? []).map((item) => ({
      productId: item.product_id,
      name: item.products?.name ?? "",
      quantity: item.quantity,
      unitPrice: item.unit_price,
    })),
  };
}

export async function create({
  customerName,
  phone,
  address,
  items,
  userId = null,
}) {
  const { data: orderId, error } = await supabase.rpc("create_order", {
    p_customer_name: customerName,
    p_phone: phone,
    p_address: address,
    p_items: items,
    p_user_id: userId,
  });

  if (error) throw error;
  return findById(orderId);
}

export async function findAll({ status } = {}) {
  let query = supabase
    .from("orders")
    .select(
      "id, user_id, customer_name, phone, address, total, status, created_at, order_items(product_id, quantity, unit_price, products(name))"
    )
    .order("id", { ascending: false });

  if (status) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data.map(formatOrder);
}

export async function findById(id) {
  const { data, error } = await supabase
    .from("orders")
    .select(
      "id, user_id, customer_name, phone, address, total, status, created_at, order_items(product_id, quantity, unit_price, products(name))"
    )
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data ? formatOrder(data) : undefined;
}

export async function findByUser(userId) {
  const { data, error } = await supabase
    .from("orders")
    .select("id, total, status, created_at")
    .eq("user_id", userId)
    .order("id", { ascending: false });

  if (error) throw error;
  return data.map((row) => ({
    id: row.id,
    total: row.total,
    status: row.status,
    createdAt: formatVietnamTime(row.created_at),
  }));
}

export async function updateStatus(id, status) {
  const { data: updated, error } = await supabase.rpc("update_order_status", {
    p_order_id: id,
    p_status: status,
  });

  if (error) throw error;
  if (!updated) return undefined;
  return findById(id);
}
