import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Category } from "../../types/api";
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from "../../services/productService";
import { getErrorMessage } from "../../services/api";
import AdminTabs from "../../components/AdminTabs";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const cats = await getCategories();
      setCategories(cats);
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
    setName("");
  };

  const handleEdit = (c: Category) => {
    setEditingId(c.id);
    setName(c.name);
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      if (editingId) {
        await updateCategory(editingId, name);
        setMessage("Đã cập nhật danh mục");
      } else {
        await createCategory(name);
        setMessage("Đã thêm danh mục");
      }
      resetForm();
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleDelete = async (c: Category) => {
    if (!confirm(`Xóa danh mục "${c.name}"?`)) return;
    setError("");
    setMessage("");
    try {
      await deleteCategory(c.id);
      setMessage("Đã xóa danh mục");
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const filteredCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="container admin-page">
      <div className="admin-header">
        <div>
          <h2 className="section-title">Quản lý danh mục</h2>
          <p className="section-subtitle">
            Thêm mới, đổi tên và xóa danh mục sản phẩm ({categories.length} danh mục)
          </p>
        </div>
        <AdminTabs />
      </div>

      <form className="form admin-form" onSubmit={handleSubmit}>
        <h3>{editingId ? `Sửa danh mục #${editingId}` : "Thêm danh mục mới"}</h3>
        <label>
          Tên danh mục
          <input
            type="text"
            placeholder="Ví dụ: Đồ thể thao"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        {error && <p className="error">{error}</p>}
        {message && <p className="success-msg">{message}</p>}
        <div className="admin-form-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? "Lưu thay đổi" : "Thêm danh mục"}
          </button>
          {editingId && (
            <button type="button" className="btn btn-ghost" onClick={resetForm}>
              Hủy
            </button>
          )}
        </div>
      </form>

      <div className="admin-filter-bar">
        <h3>Danh sách danh mục ({filteredCategories.length})</h3>
        <input
          type="text"
          className="admin-search-input"
          placeholder="Tìm nhanh theo tên danh mục..."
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
                <th>Tên danh mục</th>
                <th>Số sản phẩm</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredCategories.map((c) => (
                <tr key={c.id}>
                  <td>
                    <strong>#{c.id}</strong>
                  </td>
                  <td>
                    <span className="cat-pill">{c.name}</span>
                  </td>
                  <td>{c.productCount ?? 0} sản phẩm</td>
                  <td className="admin-row-actions">
                    <button
                      type="button"
                      className="btn-edit-sm"
                      onClick={() => handleEdit(c)}
                    >
                      Sửa
                    </button>
                    <button
                      type="button"
                      className="btn-cancel-order"
                      onClick={() => handleDelete(c)}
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
