const promos = [
  {
    id: "free-ship",
    badge: "Ưu đãi",
    title: "Miễn phí vận chuyển",
    desc: "Áp dụng cho mọi đơn từ 300.000đ trong nội thành.",
    cta: "Mua ngay",
    href: "#products",
    tone: "cyan",
    icon: "🚚",
  },
  {
    id: "new-tech",
    badge: "Mới về",
    title: "Công nghệ & phụ kiện",
    desc: "Tai nghe, chuột, loa — pin lâu, kết nối ổn định.",
    cta: "Xem điện tử",
    href: "#products",
    tone: "indigo",
    icon: "🎧",
  },
  {
    id: "ocean-style",
    badge: "Phong cách",
    title: "Sắc thủy biển xanh",
    desc: "Thời trang và phụ kiện tối giản, dễ phối đồ.",
    cta: "Khám phá",
    href: "#categories",
    tone: "teal",
    icon: "🌊",
  },
];

export default function PromoBanners() {
  return (
    <section className="container promo-section" aria-label="Ưu đãi nổi bật">
      <div className="promo-grid">
        {promos.map((p) => (
          <article key={p.id} className={`promo-card tone-${p.tone}`}>
            <div className="promo-icon" aria-hidden="true">
              {p.icon}
            </div>
            <div className="promo-body">
              <span className="promo-badge">{p.badge}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <a href={p.href} className="promo-cta">
                {p.cta} →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
