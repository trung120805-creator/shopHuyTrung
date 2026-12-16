import { useEffect, useMemo, useState } from "react";
import type { Order } from "../../types/api";
import { getAllOrders, updateOrderStatus } from "../../services/orderService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";
import {
  getOrderStatusLabel,
  ORDER_STATUS_OPTIONS,
} from "../../utils/orderStatus";
import AdminTabs from "../../components/AdminTabs";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getAllOrders();
      setOrders(data);
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const visibleOrders = useMemo(() => {
    if (!statusFilter) return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  const handleStatusChange = async (orderId: number, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      const updated = await updateOrderStatus(orderId, newStatus);
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    } catch (err) {
      alert(getErrorMessage(err));
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="container admin-page">
      <div className="admin-header">
        <div>
          <h2 className="section-title">Quản lý đơn hàng</h2>
          <p className="section-subtitle">
            Duyệt đơn, cập nhật trạng thái giao hàng và theo dõi chi tiết đơn đặt
          </p>
        </div>
        <AdminTabs />
      </div>

      <div className="admin-filter-bar">
        <h3>Danh sách đơn hàng ({visibleOrders.length})</h3>
        <div className="status-pills">
          <button
            type="button"
            className={`filter-pill ${statusFilter === "" ? "is-active" : ""}`}
            onClick={() => setStatusFilter("")}
          >
            Tất cả
          </button>
          {ORDER_STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`filter-pill ${statusFilter === opt.value ? "is-active" : ""}`}
              onClick={() => setStatusFilter(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="status error">{error}</p>}

      {loading ? (
        <p className="status">Đang tải danh sách đơn hàng...</p>
      ) : visibleOrders.length === 0 ? (
        <div className="empty-card">
          <p className="empty">Không có đơn hàng nào.</p>
        </div>
      ) : (
        <div className="table-card">
          <table className="cart-table admin-orders-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>Sản phẩm</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
                <th>Cập nhật</th>
              </tr>
            </thead>
            <tbody>
              {visibleOrders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <strong>#{o.id}</strong>
                    <div className="muted-small">
                      {new Date(o.createdAt).toLocaleString("vi-VN")}
                    </div>
                  </td>
                  <td>
                    <strong>{o.customerName}</strong>
                    <div className="muted-small">{o.phone}</div>
                    <div className="muted-small">{o.address}</div>
                  </td>
                  <td>
                    <ul className="order-items-mini">
                      {o.items.map((it) => (
                        <li key={it.productId}>
                          {it.name} × {it.quantity}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="price-cell">{formatPrice(o.total)}</td>
                  <td>
                    <span className={`status-badge status-${o.status}`}>
                      {getOrderStatusLabel(o.status)}
                    </span>
                  </td>
                  <td>
                    <select
                      className="status-select"
                      value={o.status}
                      disabled={updatingId === o.id}
                      onChange={(e) => handleStatusChange(o.id, e.target.value)}
                      aria-label={`Đổi trạng thái đơn #${o.id}`}
                    >
                      {ORDER_STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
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
