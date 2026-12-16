import * as Order from "../models/order.model.js";
import { HttpError } from "../utils/HttpError.js";
import { sendOrderConfirmationEmail } from "../utils/mailer.js";

export async function getAll(req, res) {
  res.json(await Order.findAll(req.valid.query));
}

export async function create(req, res) {
  const order = await Order.create({ ...req.valid.body, userId: req.user.id });
  sendOrderConfirmationEmail({
    to: req.user.email,
    customerName: order.customerName,
    order,
  }).catch((err) => {
    console.error("Gửi email SMTP thất bại:", err.message);
  });
  res.status(201).json(order);
}

export async function getMine(req, res) {
  res.json(await Order.findByUser(req.user.id));
}

export async function getById(req, res) {
  const order = await Order.findById(req.valid.params.id);
  if (!order || (order.userId !== req.user.id && req.user.role !== "admin")) {
    throw new HttpError(404, "Không tìm thấy đơn hàng");
  }
  res.json(order);
}

export async function cancel(req, res) {
  const order = await Order.findById(req.valid.params.id);
  if (!order || (order.userId !== req.user.id && req.user.role !== "admin")) {
    throw new HttpError(404, "Không tìm thấy đơn hàng");
  }
  if (order.status !== "pending") {
    throw new HttpError(400, "Chỉ có thể hủy đơn hàng đang ở trạng thái Chờ duyệt");
  }
  const updated = await Order.updateStatus(order.id, "cancelled");
  res.json(updated);
}

export async function updateStatus(req, res) {
  const order = await Order.updateStatus(
    req.valid.params.id,
    req.valid.body.status
  );
  if (!order) throw new HttpError(404, "Không tìm thấy đơn hàng");
  res.json(order);
}
