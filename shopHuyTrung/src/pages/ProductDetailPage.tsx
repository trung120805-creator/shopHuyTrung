import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Product } from "../data/products";
import { getProductById, getProducts } from "../services/productService";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";
import ProductCard from "../components/ProductCard";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [similar, setSimilar] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    setQuantity(1);
    getProductById(Number(id))
      .then(async (p) => {
        setProduct(p);
        setError("");
        if (p.categoryId) {
          const res = await getProducts({ categoryId: p.categoryId, limit: 4 });
          setSimilar(res.items.filter((item) => item.id !== p.id).slice(0, 3));
        } else {
          setSimilar([]);
        }
      })
      .catch((err) => {
        setProduct(null);
        setError(getErrorMessage(err));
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

  if (error || !product) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy sản phẩm"}</p>
        <Link to="/" className="btn btn-ghost">
          ← Về trang chủ
        </Link>
      </div>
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
        <span>{product.category}</span>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="detail">
        <div className="detail-gallery">
          <img
            src={product.image || "https://placehold.co/400x300?text=ShopMini"}
            alt={product.name}
          />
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
