import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} from "../controllers/product.controller.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

/* ================= PUBLIC ROUTES ================= */

// Anyone can view products
router.get("/", getProducts);
router.get("/:id", getProductById);

/* ================= ADMIN ROUTES ================= */

// Only ADMIN can create product
router.post("/", protect(["ADMIN"]), createProduct);

// Only ADMIN can update product
router.put("/:id", protect(["ADMIN"]), updateProduct);

// Only ADMIN can delete product
router.delete("/:id", protect(["ADMIN"]), deleteProduct);

export default router;
