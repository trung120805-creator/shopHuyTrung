export default function AboutPage() {
  return (
    <div className="container about-page">
      <div className="about-hero">
        <span className="about-badge">ShopHuyTrung</span>
        <h1>Giới thiệu</h1>
        <p className="about-lead">
          Ứng dụng mẫu của môn <strong>Công nghệ lập trình hiện đại</strong>,
          xây dựng bằng React + TypeScript với phong cách Đại Dương.
        </p>
      </div>

      <div className="about-grid">
        <article className="about-card">
          <h3>🎯 Mục tiêu</h3>
          <p>
            Thực hành routing nhiều trang, quản lý state toàn cục bằng Context
            và lưu giỏ hàng vào localStorage để trải nghiệm mượt mà.
          </p>
        </article>
        <article className="about-card">
          <h3>🛠 Công nghệ</h3>
          <p>
            React 19 · TypeScript · Vite · React Router 7 · Context API ·
            LocalStorage · CSS hiện đại với animation.
          </p>
        </article>
        <article className="about-card">
          <h3>🌊 Phong cách</h3>
          <p>
            Giao diện lấy cảm hứng từ đại dương: màu xanh dịu, hiệu ứng sóng
            và cảm giác trong trẻo, đẳng cấp.
          </p>
        </article>
      </div>
    </div>
  );
}
