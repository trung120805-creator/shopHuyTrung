import { NavLink } from "react-router";

export default function AdminTabs() {
  return (
    <div className="admin-tabs">
      <NavLink
        to="/admin/stats"
        className={({ isActive }) => `admin-tab ${isActive ? "is-active" : ""}`}
      >
        📊 Doanh số
      </NavLink>
      <NavLink
        to="/admin/orders"
        className={({ isActive }) => `admin-tab ${isActive ? "is-active" : ""}`}
      >
        📦 Quản lý đơn hàng
      </NavLink>
      <NavLink
        to="/admin/products"
        className={({ isActive }) => `admin-tab ${isActive ? "is-active" : ""}`}
      >
        🛍️ Quản lý sản phẩm
      </NavLink>
      <NavLink
        to="/admin/categories"
        className={({ isActive }) => `admin-tab ${isActive ? "is-active" : ""}`}
      >
        🏷️ Quản lý danh mục
      </NavLink>
    </div>
  );
}
