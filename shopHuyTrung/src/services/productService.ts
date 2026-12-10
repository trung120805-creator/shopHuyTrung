import type { Product } from "../data/products";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

type SupabaseProductRow = {
  id: number;
  name: string;
  price: number;
  image_url: string | null;
  description: string | null;
  stock: number;
  categories: { name: string } | null;
};

function mapSupabaseRow(row: SupabaseProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    price: row.price,
    image: row.image_url ?? "",
    category: row.categories?.name ?? "",
    stock: row.stock,
    description: row.description ?? "",
  };
}

async function fetchFromSupabase(path: string): Promise<Response> {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    throw new Error("Thiếu cấu hình VITE_SUPABASE_URL hoặc VITE_SUPABASE_PUBLISHABLE_KEY");
  }
  return fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
    },
  });
}

export async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_URL}/api/products?limit=50`);
    if (res.ok) {
      const data = await res.json();
      return Array.isArray(data) ? data : (data.items ?? []);
    }
  } catch {
    // Express server chưa chạy, chuyển sang gọi trực tiếp Supabase REST API
  }

  const res = await fetchFromSupabase(
    "products?select=id,name,price,image_url,description,stock,categories(name)&order=id.asc"
  );
  if (!res.ok) {
    throw new Error(`Không tải được danh sách sản phẩm (mã lỗi ${res.status})`);
  }
  const rows: SupabaseProductRow[] = await res.json();
  return rows.map(mapSupabaseRow);
}

export async function getProductById(id: number): Promise<Product | undefined> {
  try {
    const res = await fetch(`${API_URL}/api/products/${id}`);
    if (res.status === 404) {
      return undefined;
    }
    if (res.ok) {
      return res.json();
    }
  } catch {
    // Express server chưa chạy, chuyển sang gọi trực tiếp Supabase REST API
  }

  const res = await fetchFromSupabase(
    `products?id=eq.${id}&select=id,name,price,image_url,description,stock,categories(name)`
  );
  if (!res.ok) {
    throw new Error(`Không tải được chi tiết sản phẩm (mã lỗi ${res.status})`);
  }
  const rows: SupabaseProductRow[] = await res.json();
  return rows[0] ? mapSupabaseRow(rows[0]) : undefined;
}

export async function getProductsByCategory(
  category: string,
  excludeId?: number
): Promise<Product[]> {
  const products = await getProducts();
  return products
    .filter((p) => p.category === category && p.id !== excludeId)
    .slice(0, 3);
}
