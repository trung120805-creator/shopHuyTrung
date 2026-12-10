import { supabase } from "../lib/supabase.js";

export async function findAll() {
  const { data, error } = await supabase
    .from("categories")
    .select("id, name")
    .order("name", { ascending: true });

  if (error) throw error;
  return data;
}
