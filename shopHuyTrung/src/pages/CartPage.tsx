import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="container empty-cart">
        <div className="empty-cart-card">
          <div className="empty-icon" aria-hidden="true">
            🛒
          </div>
          <h2>Giỏ hàng đang trống</h2>
          <p>Hãy khám phá sản phẩm và thêm vào giỏ nhé.</p>
          <Link to="/" className="btn btn-primary">
            ← Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <div className="cart-header">
        <div>
          <h2 className="section-title">Giỏ hàng</h2>
          <p className="section-subtitle">
            {items.length} dòng sản phẩm trong giỏ
          </p>
        </div>
        <button type="button" className="link-btn clear-btn" onClick={clear}>
          Xóa hết
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-table-wrap">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Đơn giá</th>
                <th>Số lượng</th>
                <th>Thành tiền</th>
                <th aria-label="Thao tác"></th>
              </tr>
            </thead>
            <tbody>
              {items.map(({ product, quantity }) => (
                <tr key={product.id}>
                  <td>
                    <div className="cart-product">
                      <img src={product.image} alt="" />
                      <div className="cart-product-info">
                        <Link to={`/products/${product.id}`}>
                          {product.name}
                        </Link>
                        <span className="cart-cat">{product.category}</span>
                      </div>
                    </div>
                  </td>
                  <td className="cart-cell-price">
                    {formatPrice(product.price)}
                  </td>
                  <td>
                    <div className="qty">
                      <button
                        type="button"
                        onClick={() =>
                          changeQuantity(product.id, quantity - 1)
                        }
                        aria-label="Giảm"
                      >
                        −
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          changeQuantity(product.id, quantity + 1)
                        }
                        disabled={quantity >= product.stock}
                        aria-label="Tăng"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="cart-line-total">
                    {formatPrice(product.price * quantity)}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => remove(product.id)}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="cart-summary">
          <h3>Tóm tắt đơn hàng</h3>
          <div className="summary-rows">
            <div className="summary-row">
              <span>Tạm tính</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="summary-row">
              <span>Phí vận chuyển</span>
              <span>Miễn phí</span>
            </div>
            <div className="summary-row total">
              <span>Tổng cộng</span>
              <strong>{formatPrice(total)}</strong>
            </div>
          </div>
          <button type="button" className="btn btn-primary" disabled>
            Đặt hàng (buổi 7)
          </button>
          <Link to="/" className="btn btn-ghost">
            Tiếp tục mua sắm
          </Link>
        </aside>
      </div>
    </div>
  );
}
