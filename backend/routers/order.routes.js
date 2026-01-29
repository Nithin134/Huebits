 import express from "express";
import {
  createOrder,
  getOrders,
  deleteOrder
} from "../controllers/order.controller.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

/* ================= USER & ADMIN ================= */

// Place order (USER or ADMIN)
router.post("/", protect(["USER", "ADMIN"]), createOrder);

// View orders (USER or ADMIN)
router.get("/", protect(["USER", "ADMIN"]), getOrders);

/* ================= ADMIN ONLY ================= */

// Delete order (ADMIN only)
router.delete("/:id", protect(["ADMIN"]), deleteOrder);

export default router;
