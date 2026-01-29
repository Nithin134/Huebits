import express from "express";
import cors from "cors";

// DB schema
import createSchemas from "./schema.js";

// Routes
import productRoutes from "./routers/product.routes.js";
import supplierRoutes from "./routers/supplier.routes.js";
import orderRoutes from "./routers/order.routes.js";
import authRoutes from "./routers/auth.routes.js"; // 🔐 JWT auth routes

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Initialize DB tables
createSchemas();

// Health check
app.get("/", (req, res) => {
  res.send("Inventory Management API running 🚀");
});

// API routes
app.use("/api/auth", authRoutes);        // signup / signin
app.use("/api/products", productRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/orders", orderRoutes);

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
