import pool from "../db.js";

// CREATE product
export const createProduct = async (req, res) => {
  const { name, price, quantity, threshold } = req.body;
  const result = await pool.query(
    `INSERT INTO products (name, price, quantity, threshold)
     VALUES ($1,$2,$3,$4) RETURNING *`,
    [name, price, quantity, threshold]
  );
  res.json(result.rows[0]);
};

// READ all products
export const getProducts = async (req, res) => {
  const result = await pool.query("SELECT * FROM products ORDER BY id");
  res.json(result.rows);
};

// READ single product
export const getProductById = async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM products WHERE id=$1",
    [req.params.id]
  );
  res.json(result.rows[0]);
};

// UPDATE product
export const updateProduct = async (req, res) => {
  const { name, price, quantity, threshold } = req.body;
  const result = await pool.query(
    `UPDATE products
     SET name=$1, price=$2, quantity=$3, threshold=$4
     WHERE id=$5 RETURNING *`,
    [name, price, quantity, threshold, req.params.id]
  );
  res.json(result.rows[0]);
};

// DELETE product
export const deleteProduct = async (req, res) => {
  await pool.query("DELETE FROM products WHERE id=$1", [req.params.id]);
  res.json({ message: "Product deleted" });
};
