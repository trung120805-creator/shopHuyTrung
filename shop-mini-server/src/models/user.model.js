import { supabase } from "../lib/supabase.js";

const PUBLIC_FIELDS = "id, full_name, email, role, created_at";

function formatPublicUser(row) {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    role: row.role,
    createdAt: row.created_at,
  };
}

export async function findByEmail(email) {
  const { data, error } = await supabase
    .from("users")
    .select(`${PUBLIC_FIELDS}, password_hash`)
    .eq("email", email)
    .maybeSingle();

  if (error) throw error;
  if (!data) return undefined;
  return {
    ...formatPublicUser(data),
    passwordHash: data.password_hash,
  };
}

export async function findById(id) {
  const { data, error } = await supabase
    .from("users")
    .select(PUBLIC_FIELDS)
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data ? formatPublicUser(data) : undefined;
}

export async function create({ fullName, email, passwordHash, role = "customer" }) {
  const { data, error } = await supabase
    .from("users")
    .insert({
      full_name: fullName,
      email,
      password_hash: passwordHash,
      role,
    })
    .select(PUBLIC_FIELDS)
    .single();

  if (error) throw error;
  return formatPublicUser(data);
}

export async function upsertAdmin({ fullName, email, passwordHash }) {
  const { data, error } = await supabase
    .from("users")
    .upsert(
      {
        full_name: fullName,
        email,
        password_hash: passwordHash,
        role: "admin",
      },
      { onConflict: "email" }
    )
    .select(PUBLIC_FIELDS)
    .single();

  if (error) throw error;
  return formatPublicUser(data);
}
