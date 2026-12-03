import { Link } from "react-router";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="footer">
      <div className="footer-wave-top" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path d="M0,40 C260,90 520,0 780,45 C1040,90 1240,10 1440,42 L1440,90 L0,90 Z" />
        </svg>
      </div>

      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="logo">
            <span className="logo-mark" aria-hidden="true">
              🌊
            </span>
            Shop<span>HuyTrung</span>
          </Link>
          <p className="footer-desc">
            Cửa hàng trực tuyến phong cách Đại Dương · Công nghệ lập trình hiện
            đại.
          </p>
        </div>

        <div className="footer-links">
          <Link to="/">Trang chủ</Link>
          <Link to="/about">Giới thiệu</Link>
          <Link to="/cart">Giỏ hàng</Link>
        </div>

        <div className="footer-meta">
          <p>Hotline: 1900 0000 · Email: hotro@shopHuyTrung.vn</p>
          <p>© {year} ShopHuyTrung. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
