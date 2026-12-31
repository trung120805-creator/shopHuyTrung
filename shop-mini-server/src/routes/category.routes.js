import { Router } from "express";
import * as categoryController from "../controllers/category.controller.js";
import { validate } from "../middlewares/validate.js";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import { categorySchema } from "../validators/category.schema.js";
import { idParamSchema } from "../validators/product.schema.js";

const router = Router();
const adminOnly = [requireAuth, requireRole("admin")];

router.get("/", categoryController.getAll);
router.post("/", ...adminOnly, validate(categorySchema), categoryController.create);
router.put(
  "/:id",
  ...adminOnly,
  validate(idParamSchema, "params"),
  validate(categorySchema),
  categoryController.update
);
router.delete("/:id", ...adminOnly, validate(idParamSchema, "params"), categoryController.remove);

export default router;
