import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Product } from "../data/products";
import {
  getProductById,
  getProductsByCategory,
} from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";
import ProductCard from "../components/ProductCard";
import OceanStatusCard from "../components/OceanStatusCard";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [similar, setSimilar] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    setQuantity(1);
    const numId = Number(id);
    getProductById(numId)
      .then(async (p) => {
        setProduct(p);
        if (p) {
          const related = await getProductsByCategory(p.category, p.id);
          setSimilar(related);
        } else {
          setSimilar([]);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="container status loading-state">
        <div className="spinner" aria-hidden="true" />
        <p>Đang tải...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <OceanStatusCard
        pill="Sản phẩm không tồn tại"
        icon="🔍"
        code="404"
        title="Không tìm thấy sản phẩm"
        description="Sản phẩm bạn đang tìm không tồn tại, đã ngừng kinh doanh hoặc vừa bị gỡ khỏi danh mục của ShopHuyTrung."
      />
    );
  }

  const handleBuy = () => {
    add(product, quantity);
    navigate("/cart");
  };

  const outOfStock = product.stock === 0;

  return (
    <div className="container detail-page">
      <nav className="breadcrumb">
        <Link to="/">Trang chủ</Link>
        <span>/</span>
        <Link to={`/?category=${encodeURIComponent(product.category)}`}>
          {product.category}
        </Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="detail">
        <div className="detail-gallery">
          <img src={product.image} alt={product.name} />
          {outOfStock && <span className="badge-out detail-badge">Hết hàng</span>}
        </div>

        <div className="detail-info">
          <span className="product-category-pill">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="product-price detail-price">
            {formatPrice(product.price)}
          </p>
          <p className="detail-desc">{product.description}</p>
          <p className="detail-stock">
            Còn lại: <strong>{product.stock}</strong> sản phẩm
          </p>

          {outOfStock ? (
            <span className="badge-out">Hết hàng</span>
          ) : (
            <div className="detail-actions">
              <div className="qty-control">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Giảm số lượng"
                >
                  −
                </button>
                <input
                  type="number"
                  min={1}
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (Number.isNaN(v)) return;
                    setQuantity(Math.min(product.stock, Math.max(1, v)));
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock, q + 1))
                  }
                  disabled={quantity >= product.stock}
                  aria-label="Tăng số lượng"
                >
                  +
                </button>
              </div>
              <button type="button" className="btn btn-primary" onClick={handleBuy}>
                Mua ngay
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => add(product, quantity)}
              >
                Thêm vào giỏ
              </button>
            </div>
          )}
        </div>
      </div>

      {similar.length > 0 && (
        <section className="similar-section">
          <h2 className="section-title">Sản phẩm tương tự</h2>
          <p className="section-subtitle">
            Cùng danh mục «{product.category}»
          </p>
          <div className="product-grid similar-grid">
            {similar.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
