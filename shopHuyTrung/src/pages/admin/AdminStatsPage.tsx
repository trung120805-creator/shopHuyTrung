import { useEffect, useMemo, useState } from "react";
import type { Order } from "../../types/api";
import { getAllOrders } from "../../services/orderService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";
import { getOrderStatusLabel } from "../../utils/orderStatus";
import AdminTabs from "../../components/AdminTabs";

const RING_RADIUS = 46;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

type BucketKey = "done" | "pending" | "confirmed" | "shipping" | "cancelled";

type StatRingProps = {
  label: string;
  value: string;
  sub: string;
  percent: number;
  color: string;
  featured?: boolean;
  onClick?: () => void;
};

function StatRingCard({
  label,
  value,
  sub,
  percent,
  color,
  featured,
  onClick,
}: StatRingProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = RING_CIRCUMFERENCE * (1 - clamped / 100);

  return (
    <button
      type="button"
      className={`stat-ring-card clickable ${featured ? "is-featured" : ""}`}
      onClick={onClick}
    >
      <div
        className="ring-wrap"
        style={{ "--ring-color": color } as React.CSSProperties}
      >
        <svg className="ring-svg" viewBox="0 0 116 116" aria-hidden="true">
          <circle className="ring-orbit" cx="58" cy="58" r="53" />
          <circle className="ring-track" cx="58" cy="58" r={RING_RADIUS} />
          <circle
            className="ring-progress"
            cx="58"
            cy="58"
            r={RING_RADIUS}
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="ring-center">
          <span>{Math.round(clamped)}%</span>
        </div>
      </div>
      <div className="stat-ring-info">
        <span className="stat-label">{label}</span>
        <strong className="stat-value">{value}</strong>
        <span className="stat-sub">{sub}</span>
        <span className="stat-hint">Bấm để xem sản phẩm liên quan →</span>
      </div>
    </button>
  );
}

export default function AdminStatsPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeBucket, setActiveBucket] = useState<BucketKey | null>(null);

  useEffect(() => {
    setLoading(true);
    getAllOrders()
      .then((data) => {
        setOrders(data);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  const summary = useMemo(() => {
    const byStatus: Record<BucketKey, Order[]> = {
      done: [],
      pending: [],
      confirmed: [],
      shipping: [],
      cancelled: [],
    };
    for (const o of orders) {
      if (o.status in byStatus) {
        byStatus[o.status as BucketKey].push(o);
      }
    }

    const doneRevenue = byStatus.done.reduce((s, o) => s + o.total, 0);
    const doneUnits = byStatus.done.reduce(
      (s, o) => s + o.items.reduce((acc, it) => acc + it.quantity, 0),
      0
    );
    const totalOrders = orders.length;
    const donePercent = totalOrders > 0 ? (byStatus.done.length / totalOrders) * 100 : 0;

    const statusMeta: {
      key: BucketKey;
      label: string;
      color: string;
      count: number;
      amount: number;
    }[] = [
      {
        key: "pending",
        label: "Chờ duyệt",
        color: "#d97706",
        count: byStatus.pending.length,
        amount: byStatus.pending.reduce((s, o) => s + o.total, 0),
      },
      {
        key: "confirmed",
        label: "Đã xác nhận",
        color: "#0284c7",
        count: byStatus.confirmed.length,
        amount: byStatus.confirmed.reduce((s, o) => s + o.total, 0),
      },
      {
        key: "shipping",
        label: "Đang giao",
        color: "#7c3aed",
        count: byStatus.shipping.length,
        amount: byStatus.shipping.reduce((s, o) => s + o.total, 0),
      },
      {
        key: "done",
        label: "Hoàn thành",
        color: "#16a34a",
        count: byStatus.done.length,
        amount: doneRevenue,
      },
      {
        key: "cancelled",
        label: "Đã hủy",
        color: "#dc2626",
        count: byStatus.cancelled.length,
        amount: byStatus.cancelled.reduce((s, o) => s + o.total, 0),
      },
    ];

    return {
      byStatus,
      doneRevenue,
      doneUnits,
      totalOrders,
      donePercent,
      statusMeta,
    };
  }, [orders]);

  const modalData = useMemo(() => {
    if (!activeBucket) return null;
    const list = summary.byStatus[activeBucket];
    const productMap = new Map<
      number,
      { productId: number; name: string; quantity: number; revenue: number }
    >();
    for (const order of list) {
      for (const item of order.items) {
        const cur = productMap.get(item.productId) ?? {
          productId: item.productId,
          name: item.name,
          quantity: 0,
          revenue: 0,
        };
        cur.quantity += item.quantity;
        cur.revenue += item.unitPrice * item.quantity;
        productMap.set(item.productId, cur);
      }
    }
    const products = Array.from(productMap.values()).sort(
      (a, b) => b.quantity - a.quantity
    );
    const totalAmount = list.reduce((s, o) => s + o.total, 0);
    const totalUnits = products.reduce((s, p) => s + p.quantity, 0);

    return {
      title:
        activeBucket === "done"
          ? "Tổng doanh thu (Đơn đã hoàn thành)"
          : `Đơn hàng trạng thái: ${getOrderStatusLabel(activeBucket)}`,
      orders: list,
      products,
      totalAmount,
      totalUnits,
    };
  }, [activeBucket, summary]);

  return (
    <div className="container admin-page">
      <div className="admin-header">
        <div>
          <h2 className="section-title">Thống kê doanh số</h2>
          <p className="section-subtitle">
            Chỉ các đơn đã <strong>Hoàn thành</strong> mới được cộng vào Tổng doanh thu. Bấm vào từng thẻ để xem sản phẩm liên quan.
          </p>
        </div>
        <AdminTabs />
      </div>

      {error && <p className="status error">{error}</p>}

      {loading ? (
        <p className="status">Đang tải dữ liệu doanh số...</p>
      ) : (
        <>
          <section className="stats-hero" aria-label="Tổng doanh thu">
            <StatRingCard
              featured
              label="Tổng doanh thu (Hoàn thành)"
              value={formatPrice(summary.doneRevenue)}
              sub={`${summary.byStatus.done.length} đơn hoàn thành · ${summary.doneUnits} sản phẩm đã bán`}
              percent={summary.donePercent || (summary.doneRevenue > 0 ? 100 : 0)}
              color="#0284c7"
              onClick={() => setActiveBucket("done")}
            />
            <StatRingCard
              label="Sản phẩm đã bán (Hoàn thành)"
              value={`${summary.doneUnits} sản phẩm`}
              sub="Không tính đơn chờ duyệt, đang giao hoặc đã hủy"
              percent={Math.min(100, summary.doneUnits > 0 ? Math.max(20, summary.doneUnits * 5) : 0)}
              color="#0d9488"
              onClick={() => setActiveBucket("done")}
            />
          </section>

          <section className="status-cards-grid" aria-label="Phân bổ theo trạng thái">
            {summary.statusMeta.map((st) => (
              <button
                key={st.key}
                type="button"
                className={`status-summary-card status-${st.key}`}
                onClick={() => setActiveBucket(st.key)}
              >
                <div className="status-summary-top">
                  <span className={`status-badge status-${st.key}`}>
                    {st.label}
                  </span>
                  <strong>{st.count} đơn</strong>
                </div>
                <div className="status-summary-amount">
                  {formatPrice(st.amount)}
                </div>
                <span className="stat-hint">Xem chi tiết →</span>
              </button>
            ))}
          </section>
        </>
      )}

      {modalData && (
        <div
          className="stats-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveBucket(null)}
        >
          <div className="stats-modal" onClick={(e) => e.stopPropagation()}>
            <div className="stats-modal-head">
              <div>
                <h3>{modalData.title}</h3>
                <p className="section-subtitle">
                  {modalData.orders.length} đơn · {modalData.totalUnits} sản phẩm ·{" "}
                  <strong>{formatPrice(modalData.totalAmount)}</strong>
                </p>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActiveBucket(null)}
                aria-label="Đóng"
              >
                ✕
              </button>
            </div>

            {modalData.products.length === 0 ? (
              <p className="empty">Chưa có sản phẩm nào trong nhóm này.</p>
            ) : (
              <div className="stats-modal-body">
                <h4>Sản phẩm liên quan</h4>
                <table className="cart-table">
                  <thead>
                    <tr>
                      <th>Sản phẩm</th>
                      <th>Số lượng</th>
                      <th>Tổng tiền</th>
                    </tr>
                  </thead>
                  <tbody>
                    {modalData.products.map((p) => (
                      <tr key={p.productId}>
                        <td>{p.name}</td>
                        <td>{p.quantity}</td>
                        <td className="price-cell">{formatPrice(p.revenue)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <h4>Đơn hàng ({modalData.orders.length})</h4>
                <div className="modal-orders-list">
                  {modalData.orders.map((o) => (
                    <div key={o.id} className="modal-order-chip">
                      <span>
                        <strong>#{o.id}</strong> · {o.customerName}
                      </span>
                      <span className="price-cell">{formatPrice(o.total)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
