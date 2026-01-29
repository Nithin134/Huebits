import pool from "./db.js";

const createSchemas = async () => {
  try {
    /* ================= PRODUCTS TABLE ================= */
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        price NUMERIC(10,2) NOT NULL,
        quantity INT DEFAULT 0,
        threshold INT DEFAULT 10,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    /* ================= SUPPLIERS TABLE ================= */
    await pool.query(`
      CREATE TABLE IF NOT EXISTS suppliers (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    /* ================= ORDERS TABLE ================= */
    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        product_id INT NOT NULL,
        supplier_id INT NOT NULL,
        order_quantity INT NOT NULL CHECK (order_quantity > 0),
        order_status VARCHAR(20) DEFAULT 'PLACED',
        order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

        CONSTRAINT fk_product
          FOREIGN KEY (product_id)
          REFERENCES products(id),

        CONSTRAINT fk_supplier
          FOREIGN KEY (supplier_id)
          REFERENCES suppliers(id)
      );
    `);

    /* ================= USERS TABLE (JWT) ================= */
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(20) DEFAULT 'USER',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log("✅ All schemas created successfully");

  } catch (error) {
    console.error("❌ Schema creation failed:", error.message);
  }
};

export default createSchemas;
