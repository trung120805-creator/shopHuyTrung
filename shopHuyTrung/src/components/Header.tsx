import { Link, NavLink } from "react-router";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const { count } = useCart();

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
          <NavLink to="/cart">Giỏ hàng</NavLink>
        </nav>

        <Link to="/cart" className="cart-link">
          <span aria-hidden="true">🛒</span>
          <span>Giỏ hàng ({count})</span>
        </Link>
      </div>
    </header>
  );
}
