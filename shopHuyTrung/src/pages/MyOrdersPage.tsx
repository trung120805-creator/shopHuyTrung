import { useEffect, useState } from "react";
import { Link } from "react-router";
import { cancelOrder, getMyOrders } from "../services/orderService";
import type { OrderSummary } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import { formatDateTime, formatPrice } from "../utils/format";
import { getOrderStatusLabel } from "../utils/orderStatus";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<OrderSummary[] | null>(null);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  const load = () => {
    getMyOrders()
      .then((data) => {
        setOrders(data);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)));
  };

  useEffect(() => {
    load();
  }, []);

  const handleCancel = async (orderId: number) => {
    if (!confirm(`Bạn chắc chắn muốn hủy đơn #${orderId}?`)) return;
    setBusyId(orderId);
    try {
      await cancelOrder(orderId);
      load();
    } catch (err) {
      alert(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  if (error) return <p className="container status error">{error}</p>;
  if (!orders) return <p className="container status">Đang tải...</p>;

  return (
    <div className="container my-orders-page">
      <div className="page-head">
        <div>
          <h2 className="section-title">Đơn hàng của tôi</h2>
          <p className="section-subtitle">
            Bạn có thể hủy đơn khi đơn vẫn đang ở trạng thái Chờ duyệt.
          </p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="empty-card">
          <p className="empty">Bạn chưa có đơn hàng nào.</p>
          <Link to="/" className="btn btn-primary">
            Mua sắm ngay
          </Link>
        </div>
      ) : (
        <div className="table-card">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Ngày đặt</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <Link to={`/orders/${o.id}`} className="order-id-link">
                      #{o.id}
                    </Link>
                  </td>
                  <td>{formatDateTime(o.createdAt)}</td>
                  <td className="price-cell">{formatPrice(o.total)}</td>
                  <td>
                    <span className={`status-badge status-${o.status}`}>
                      {getOrderStatusLabel(o.status)}
                    </span>
                  </td>
                  <td>
                    {o.status === "pending" ? (
                      <button
                        type="button"
                        className="btn-cancel-order"
                        disabled={busyId === o.id}
                        onClick={() => handleCancel(o.id)}
                      >
                        {busyId === o.id ? "Đang hủy..." : "Hủy đơn"}
                      </button>
                    ) : (
                      <Link to={`/orders/${o.id}`} className="link-btn">
                        Chi tiết
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
