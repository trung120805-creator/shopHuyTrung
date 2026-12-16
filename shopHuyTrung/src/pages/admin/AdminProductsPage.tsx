import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Product } from "../../data/products";
import type { Category } from "../../types/api";
import {
  createProduct,
  deleteProduct,
  getCategories,
  getProducts,
  updateProduct,
} from "../../services/productService";
import type { ProductInput } from "../../services/productService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";
import AdminTabs from "../../components/AdminTabs";

const EMPTY: ProductInput = {
  name: "",
  price: 0,
  stock: 0,
  categoryId: 0,
  image: "",
  description: "",
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<ProductInput>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const [page, cats] = await Promise.all([
        getProducts({ limit: 50 }),
        getCategories(),
      ]);
      setProducts(page.items);
      setCategories(cats);
      if (cats.length > 0 && form.categoryId === 0) {
        setForm((prev) => ({ ...prev, categoryId: cats[0].id }));
      }
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({ ...EMPTY, categoryId: categories[0]?.id ?? 0 });
  };

  const handleEdit = (p: Product) => {
    setEditingId(p.id);
    setMessage("");
    setError("");
    setForm({
      name: p.name,
      price: p.price,
      stock: p.stock,
      categoryId: p.categoryId ?? categories[0]?.id ?? 0,
      image: p.image,
      description: p.description ?? "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      if (editingId) {
        await updateProduct(editingId, form);
        setMessage("Đã cập nhật sản phẩm");
      } else {
        await createProduct(form);
        setMessage("Đã thêm sản phẩm");
      }
      resetForm();
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleDelete = async (p: Product) => {
    if (!confirm(`Xóa "${p.name}"?`)) return;
    setError("");
    setMessage("");
    try {
      await deleteProduct(p.id);
      setMessage("Đã xóa sản phẩm");
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="container admin-page">
      <div className="admin-header">
        <div>
          <h2 className="section-title">Quản lý sản phẩm</h2>
          <p className="section-subtitle">
            Thêm mới, chỉnh sửa giá, ảnh và tồn kho ({products.length} sản phẩm)
          </p>
        </div>
        <AdminTabs />
      </div>

      <form className="form admin-form" onSubmit={handleSubmit}>
        <h3>{editingId ? `Sửa sản phẩm #${editingId}` : "Thêm sản phẩm mới"}</h3>
        <div className="admin-form-grid">
          <label>
            Tên sản phẩm
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </label>
          <label>
            Danh mục
            <select
              value={form.categoryId}
              onChange={(e) =>
                setForm({ ...form, categoryId: Number(e.target.value) })
              }
              required
            >
              <option value={0} disabled>
                Chọn danh mục
              </option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Giá (VNĐ)
            <input
              type="number"
              min={0}
              value={form.price}
              onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
              required
            />
          </label>
          <label>
            Tồn kho
            <input
              type="number"
              min={0}
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
              required
            />
          </label>
        </div>
        <label>
          URL ảnh
          <input
            type="text"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
        </label>
        <label>
          Mô tả
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </label>
        {error && <p className="error">{error}</p>}
        {message && <p className="success-msg">{message}</p>}
        <div className="admin-form-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? "Lưu thay đổi" : "Thêm sản phẩm"}
          </button>
          {editingId && (
            <button type="button" className="btn btn-ghost" onClick={resetForm}>
              Hủy
            </button>
          )}
        </div>
      </form>

      <div className="admin-filter-bar">
        <h3>Danh sách sản phẩm ({filteredProducts.length})</h3>
        <input
          type="text"
          className="admin-search-input"
          placeholder="Tìm nhanh theo tên sản phẩm..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="status">Đang tải danh sách...</p>
      ) : (
        <div className="table-card">
          <table className="cart-table admin-products-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Sản phẩm</th>
                <th>Danh mục</th>
                <th>Giá</th>
                <th>Kho</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p) => (
                <tr key={p.id}>
                  <td>
                    <strong>#{p.id}</strong>
                  </td>
                  <td>
                    <div className="admin-prod-cell">
                      <img
                        src={p.image || "https://placehold.co/80x80?text=SP"}
                        alt={p.name}
                        className="admin-prod-thumb"
                      />
                      <div>
                        <strong>{p.name}</strong>
                        {p.description && (
                          <div className="muted-small admin-prod-desc">
                            {p.description}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="cat-pill">{p.category}</span>
                  </td>
                  <td className="price-cell">{formatPrice(p.price)}</td>
                  <td>
                    <span
                      className={`stock-pill ${
                        p.stock === 0 ? "out" : p.stock <= 5 ? "low" : "ok"
                      }`}
                    >
                      {p.stock === 0 ? "Hết hàng" : `Còn ${p.stock}`}
                    </span>
                  </td>
                  <td className="admin-row-actions">
                    <button
                      type="button"
                      className="btn-edit-sm"
                      onClick={() => handleEdit(p)}
                    >
                      Sửa
                    </button>
                    <button
                      type="button"
                      className="btn-cancel-order"
                      onClick={() => handleDelete(p)}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
