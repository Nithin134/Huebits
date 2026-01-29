 import pool from "../db.js";

/* ================= CREATE ORDER ================= */
export const createOrder = async (req, res) => {
  const { product_id, supplier_id, order_quantity } = req.body;

  try {
    await pool.query("BEGIN");

    // Check product exists
    const productCheck = await pool.query(
      "SELECT quantity FROM products WHERE id = $1",
      [product_id]
    );

    if (productCheck.rows.length === 0) {
      throw new Error("Product does not exist");
    }

    const availableQty = productCheck.rows[0].quantity;

    // Check stock
    if (availableQty < order_quantity) {
      throw new Error("Insufficient product quantity");
    }

    // Insert order
    await pool.query(
      `INSERT INTO orders (product_id, supplier_id, order_quantity)
       VALUES ($1, $2, $3)`,
      [product_id, supplier_id, order_quantity]
    );

    // Reduce product quantity
    await pool.query(
      `UPDATE products
       SET quantity = quantity - $1
       WHERE id = $2`,
      [order_quantity, product_id]
    );

    await pool.query("COMMIT");

    res.status(201).json({
      message: "Order placed successfully, product quantity updated"
    });

  } catch (error) {
    await pool.query("ROLLBACK");
    res.status(400).json({ error: error.message });
  }
};

/* ================= GET ORDERS ================= */
export const getOrders = async (req, res) => {
  const result = await pool.query(`
    SELECT o.id,
           p.name AS product,
           s.name AS supplier,
           o.order_quantity,
           o.order_date
    FROM orders o
    JOIN products p ON o.product_id = p.id
    JOIN suppliers s ON o.supplier_id = s.id
    ORDER BY o.id DESC
  `);

  res.json(result.rows);
};

/* ================= DELETE ORDER ================= */
export const deleteOrder = async (req, res) => {
  const orderId = req.params.id;

  try {
    await pool.query("BEGIN");

    // Get order details
    const orderResult = await pool.query(
      "SELECT product_id, order_quantity FROM orders WHERE id = $1",
      [orderId]
    );

    if (orderResult.rows.length === 0) {
      throw new Error("Order not found");
    }

    const { product_id, order_quantity } = orderResult.rows[0];

    // Delete order
    await pool.query(
      "DELETE FROM orders WHERE id = $1",
      [orderId]
    );

    // Restore product quantity
    await pool.query(
      "UPDATE products SET quantity = quantity + $1 WHERE id = $2",
      [order_quantity, product_id]
    );

    await pool.query("COMMIT");

    res.json({ message: "Order deleted and stock restored" });

  } catch (error) {
    await pool.query("ROLLBACK");
    res.status(400).json({ error: error.message });
  }
};
