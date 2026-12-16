import nodemailer from "nodemailer";

function formatVND(amount) {
  return new Intl.NumberFormat("vi-VN").format(amount) + " đ";
}

function createTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;

  const port = Number(process.env.SMTP_PORT || 587);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function sendOrderConfirmationEmail({ to, customerName, order }) {
  const transporter = createTransporter();
  if (!transporter || !to) return;

  const rowsHtml = order.items
    .map(
      (item) => `
      <tr>
        <td style="padding:8px;border-bottom:1px solid #e2e8f0;">${item.name}</td>
        <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:center;">${item.quantity}</td>
        <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;">${formatVND(item.unitPrice)}</td>
        <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;"><strong>${formatVND(item.unitPrice * item.quantity)}</strong></td>
      </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;color:#0f172a;background:#f8fafc;padding:24px;border-radius:12px;">
      <div style="background:#ffffff;padding:24px;border-radius:12px;border:1px solid #e2e8f0;">
        <h2 style="margin:0 0 8px;color:#0284c7;">Xác nhận đặt hàng #${order.id}</h2>
        <p style="margin:0 0 16px;color:#475569;">Xin chào <strong>${customerName}</strong>, cảm ơn bạn đã đặt hàng tại <strong>ShopHuyTrung</strong>!</p>
        <p style="margin:0 0 6px;"><strong>Trạng thái:</strong> Chờ duyệt</p>
        <p style="margin:0 0 6px;"><strong>Số điện thoại:</strong> ${order.phone}</p>
        <p style="margin:0 0 16px;"><strong>Địa chỉ giao hàng:</strong> ${order.address}</p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="padding:8px;text-align:left;">Sản phẩm</th>
              <th style="padding:8px;text-align:center;">SL</th>
              <th style="padding:8px;text-align:right;">Đơn giá</th>
              <th style="padding:8px;text-align:right;">Thành tiền</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
        <p style="margin:16px 0 0;font-size:16px;text-align:right;">
          Tổng cộng: <strong style="color:#0284c7;">${formatVND(order.total)}</strong>
        </p>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"ShopHuyTrung" <${process.env.SMTP_USER}>`,
    to,
    subject: `[ShopHuyTrung] Xác nhận đơn hàng #${order.id}`,
    html,
  });
}
