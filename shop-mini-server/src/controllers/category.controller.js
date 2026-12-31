import * as Category from "../models/category.model.js";
import { HttpError } from "../utils/HttpError.js";

export async function getAll(req, res) {
  res.json(await Category.findAll());
}

export async function create(req, res) {
  const category = await Category.create(req.valid.body);
  res.status(201).json(category);
}

export async function update(req, res) {
  const category = await Category.update(req.valid.params.id, req.valid.body);
  if (!category) throw new HttpError(404, "Không tìm thấy danh mục");
  res.json(category);
}

export async function remove(req, res) {
  const deleted = await Category.remove(req.valid.params.id);
  if (!deleted) throw new HttpError(404, "Không tìm thấy danh mục");
  res.status(204).end();
}
