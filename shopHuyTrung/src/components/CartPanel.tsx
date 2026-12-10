import type { CartItem } from "../utils/cart";
import { calcTotal, countItems } from "../utils/cart";
import { formatPrice } from "../utils/format";

type Props = {
  items: CartItem[];
  onChangeQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onClear: () => void;
  onClose: () => void;
};

export default function CartPanel({
  items,
  onChangeQuantity,
  onRemove,
  onClear,
  onClose,
}: Props) {
  const totalItems = countItems(items);

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside
        className="cart-panel"
        aria-label="Giỏ hàng"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-head">
          <div className="cart-head-title">
            <h2>Giỏ hàng</h2>
            <span className="cart-head-badge">{totalItems} món</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty-icon" aria-hidden="true">
              🛒
            </span>
            <p className="empty">Giỏ hàng đang trống.</p>
            <button
              type="button"
              className="btn continue-btn"
              onClick={onClose}
            >
              Tiếp tục mua sắm
            </button>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="cart-item">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="cart-item-img"
                  />
                  <div className="cart-item-info">
                    <strong>{product.name}</strong>
                    <p>{formatPrice(product.price)}</p>
                    <div className="qty">
                      <button
                        type="button"
                        onClick={() =>
                          onChangeQuantity(product.id, quantity - 1)
                        }
                        aria-label={`Giảm số lượng ${product.name}`}
                      >
                        −
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          onChangeQuantity(product.id, quantity + 1)
                        }
                        disabled={quantity >= product.stock}
                        aria-label={`Tăng số lượng ${product.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-actions">
                    <span className="cart-item-subtotal">
                      {formatPrice(product.price * quantity)}
                    </span>
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => onRemove(product.id)}
                    >
                      Xóa
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Tổng cộng</span>
                <strong>{formatPrice(calcTotal(items))}</strong>
              </div>
              <button
                type="button"
                className="clear-cart-btn"
                onClick={onClear}
              >
                Xóa hết
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
