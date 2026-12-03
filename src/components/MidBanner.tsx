import { Link } from "react-router";

export default function MidBanner() {
  return (
    <section className="mid-banner">
      <div className="container mid-banner-inner">
        <div className="mid-banner-copy">
          <span className="mid-banner-badge">Bộ sưu tập mùa này</span>
          <h2>
            Sống nhẹ nhàng hơn với <em>ShopHuyTrung</em>
          </h2>
          <p>
            Từ thời trang đến đồ gia dụng — chọn lọc kỹ, giao diện trong trẻo,
            trải nghiệm mua sắm mượt mà trên mọi thiết bị.
          </p>
          <div className="mid-banner-actions">
            <Link to="/about" className="btn btn-primary">
              Về chúng tôi
            </Link>
            <a href="#products" className="btn btn-ghost">
              Xem sản phẩm
            </a>
          </div>
        </div>
        <div className="mid-banner-stats" aria-hidden="true">
          <div className="stat-pill">
            <strong>16+</strong>
            <span>Sản phẩm</span>
          </div>
          <div className="stat-pill">
            <strong>4</strong>
            <span>Danh mục</span>
          </div>
          <div className="stat-pill">
            <strong>24h</strong>
            <span>Hỗ trợ</span>
          </div>
        </div>
      </div>
    </section>
  );
}
