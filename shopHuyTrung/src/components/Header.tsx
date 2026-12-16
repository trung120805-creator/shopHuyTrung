import { Link, NavLink } from "react-router";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";

export default function Header() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const isAdmin = user?.role === "admin";

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <span className="logo-mark" aria-hidden="true">
            🌊
          </span>
          Shop<span>HuyTrung</span>
        </Link>

        <nav className="nav" aria-label="Điều hướng chính">
          <NavLink to="/" end>
            Trang chủ
          </NavLink>
          <NavLink to="/about">Giới thiệu</NavLink>
          {!isAdmin && <NavLink to="/cart">Giỏ hàng</NavLink>}
          {user && !isAdmin && <NavLink to="/my-orders">Đơn của tôi</NavLink>}
          {isAdmin && <NavLink to="/admin/stats">Quản trị</NavLink>}
        </nav>

        <div className="header-actions">
          {user ? (
            <>
              <span className="hello">Chào, {user.fullName}</span>
              <button type="button" className="logout-btn" onClick={logout}>
                Đăng xuất
              </button>
            </>
          ) : (
            <Link to="/login" className="auth-link">
              Đăng nhập
            </Link>
          )}
          {!isAdmin && (
            <Link to="/cart" className="cart-link">
              <span aria-hidden="true">🛒</span>
              <span>Giỏ hàng ({count})</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
