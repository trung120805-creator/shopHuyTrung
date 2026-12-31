import { supabase } from "../lib/supabase.js";

function formatCategory(row) {
  return {
    id: row.id,
    name: row.name,
    productCount: row.products?.[0]?.count ?? 0,
  };
}

export async function findAll() {
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, products(count)")
    .order("id", { ascending: true });

  if (error) throw error;
  return data.map(formatCategory);
}

export async function create({ name }) {
  const { data, error } = await supabase
    .from("categories")
    .insert({ name })
    .select("id, name")
    .single();

  if (error) throw error;
  return { ...data, productCount: 0 };
}

export async function update(id, { name }) {
  const { data, error } = await supabase
    .from("categories")
    .update({ name })
    .eq("id", id)
    .select("id, name, products(count)")
    .maybeSingle();

  if (error) throw error;
  return data ? formatCategory(data) : undefined;
}

export async function remove(id) {
  const { data, error } = await supabase
    .from("categories")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) throw error;
  return Boolean(data);
}
