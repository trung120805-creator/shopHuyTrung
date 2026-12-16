import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Order } from "../types/api";
import { cancelOrder, getOrderById } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import { formatDateTime, formatPrice } from "../utils/format";
import { getOrderStatusLabel } from "../utils/orderStatus";

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    setLoading(true);
    getOrderById(Number(id))
      .then((res) => {
        setOrder(res);
        setError("");
      })
      .catch((err) => {
        setOrder(null);
        setError(getErrorMessage(err));
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleCancel = async () => {
    if (!order) return;
    if (!confirm(`Bạn chắc chắn muốn hủy đơn #${order.id}?`)) return;
    setCancelling(true);
    try {
      const updated = await cancelOrder(order.id);
      setOrder(updated);
    } catch (err) {
      alert(getErrorMessage(err));
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return <p className="container status">Đang tải thông tin đơn hàng...</p>;
  }

  if (error || !order) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy đơn hàng"}</p>
        <Link to="/" className="btn btn-ghost">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="container order-success">
      <div className="order-detail-card">
        <div className="order-detail-head">
          <div>
            <h2>
              {order.status === "cancelled"
                ? `Đơn hàng #${order.id} đã bị hủy`
                : `Chi tiết đơn hàng #${order.id}`}
            </h2>
            <p className="section-subtitle">
              Ngày đặt: {formatDateTime(order.createdAt)}
            </p>
          </div>
          <span className={`status-badge status-${order.status}`}>
            {getOrderStatusLabel(order.status)}
          </span>
        </div>

        <div className="order-info-grid">
          <p>
            <span>Người nhận:</span>
            <strong>{order.customerName}</strong>
          </p>
          <p>
            <span>Số điện thoại:</span>
            <strong>{order.phone}</strong>
          </p>
          <p>
            <span>Địa chỉ giao hàng:</span>
            <strong>{order.address}</strong>
          </p>
        </div>

        <table className="cart-table">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Đơn giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.productId}>
                <td>{item.name}</td>
                <td>{formatPrice(item.unitPrice)}</td>
                <td>{item.quantity}</td>
                <td>{formatPrice(item.unitPrice * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="order-total">
          Tổng cộng: <strong>{formatPrice(order.total)}</strong>
        </p>

        <div className="order-success-actions">
          {order.status === "pending" && (
            <button
              type="button"
              className="btn-cancel-order"
              disabled={cancelling}
              onClick={handleCancel}
            >
              {cancelling ? "Đang hủy..." : "Hủy đơn hàng"}
            </button>
          )}
          <Link to="/my-orders" className="btn btn-ghost">
            Xem đơn của tôi
          </Link>
          <Link to="/" className="btn btn-primary">
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    </div>
  );
}
