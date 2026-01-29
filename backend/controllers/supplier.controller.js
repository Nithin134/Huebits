import pool from "../db.js";

export const createSupplier = async (req, res) => {
  const { name, email } = req.body;
  const result = await pool.query(
    `INSERT INTO suppliers (name, email)
     VALUES ($1,$2) RETURNING *`,
    [name, email]
  );
  res.json(result.rows[0]);
};

export const getSuppliers = async (req, res) => {
  const result = await pool.query("SELECT * FROM suppliers ORDER BY id");
  res.json(result.rows);
};

export const updateSupplier = async (req, res) => {
  const { name, email } = req.body;
  const result = await pool.query(
    `UPDATE suppliers SET name=$1, email=$2
     WHERE id=$3 RETURNING *`,
    [name, email, req.params.id]
  );
  res.json(result.rows[0]);
};

export const deleteSupplier = async (req, res) => {
  await pool.query("DELETE FROM suppliers WHERE id=$1", [req.params.id]);
  res.json({ message: "Supplier deleted" });
};
