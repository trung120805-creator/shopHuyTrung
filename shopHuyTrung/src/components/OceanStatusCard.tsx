import { Link } from "react-router";

type Props = {
  pill: string;
  icon: string;
  code: string;
  title: string;
  description: string;
};

export default function OceanStatusCard({
  pill,
  icon,
  code,
  title,
  description,
}: Props) {
  return (
    <section className="container not-found">
      <div className="not-found-card">
        <div className="not-found-hero">
          <div className="not-found-bubbles" aria-hidden="true">
            <span className="nf-bubble nfb1" />
            <span className="nf-bubble nfb2" />
            <span className="nf-bubble nfb3" />
          </div>
          <span className="not-found-pill">{pill}</span>
          <div className="not-found-visual" aria-hidden="true">
            <span className="not-found-compass">{icon}</span>
            <div className="not-found-code">{code}</div>
          </div>

          <div className="not-found-wave" aria-hidden="true">
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
              <path d="M0,56 C240,116 480,8 720,60 C960,112 1200,16 1440,56 L1440,120 L0,120 Z" />
            </svg>
          </div>
        </div>

        <div className="not-found-body">
          <h1>{title}</h1>
          <p>{description}</p>

          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary">
              ← Về trang chủ
            </Link>
            <Link to="/cart" className="btn btn-ghost">
              🛒 Xem giỏ hàng
            </Link>
          </div>

          <div className="not-found-links">
            <span>Gợi ý nhanh:</span>
            <Link to="/">Sản phẩm nổi bật</Link>
            <Link to="/about">Giới thiệu ShopHuyTrung</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
