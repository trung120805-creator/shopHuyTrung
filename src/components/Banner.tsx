export default function Banner() {
  return (
    <section id="top" className="banner">
      <div className="banner-grid">
        <div className="banner-content">
          <span className="banner-badge">
            <span className="pulse-dot" aria-hidden="true" />
            Sắc Thủy Biển Xanh · Bộ sưu tập mới
          </span>
          <h1>
            Thuận dòng phong cách tại <span>ShopHuyTrung</span>
          </h1>
          <p>
            Không gian mua sắm mang hơi thở đại dương xanh thẳm — tinh gọn,
            mát lành và chuẩn gu. Miễn phí vận chuyển cho đơn từ 300.000 đ.
          </p>
          <div className="banner-actions">
            <a className="banner-button primary" href="#products">
              Khám phá ngay
              <span aria-hidden="true">→</span>
            </a>
            <a className="banner-button secondary" href="#categories">
              Xem danh mục
            </a>
          </div>
        </div>

        <div className="banner-highlights" aria-label="Điểm nổi bật">
          <div className="highlight-card">
            <span className="highlight-icon">🌊</span>
            <div>
              <strong>Giao nhanh 2H</strong>
              <p>Xuyên suốt như dòng chảy</p>
            </div>
          </div>
          <div className="highlight-card">
            <span className="highlight-icon">💎</span>
            <div>
              <strong>Chính hãng 100%</strong>
              <p>Trong trẻo &amp; minh bạch</p>
            </div>
          </div>
          <div className="highlight-card">
            <span className="highlight-icon">⚓</span>
            <div>
              <strong>Đổi trả 30 ngày</strong>
              <p>Vững vàng an tâm</p>
            </div>
          </div>
        </div>
      </div>

      <div className="banner-bubbles" aria-hidden="true">
        <span className="bubble b1" />
        <span className="bubble b2" />
        <span className="bubble b3" />
        <span className="bubble b4" />
        <span className="bubble b5" />
        <span className="bubble b6" />
      </div>

      <div className="banner-waves" aria-hidden="true">
        <svg
          className="wave-svg wave-back"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path d="M0,48 C240,108 480,0 720,56 C960,112 1200,12 1440,56 L1440,120 L0,120 Z" />
        </svg>
        <svg
          className="wave-svg wave-mid"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path d="M0,64 C300,10 540,110 840,52 C1080,8 1260,92 1440,48 L1440,120 L0,120 Z" />
        </svg>
        <svg
          className="wave-svg wave-front"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path d="M0,76 C220,24 440,104 720,72 C1000,40 1220,108 1440,68 L1440,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  );
}
