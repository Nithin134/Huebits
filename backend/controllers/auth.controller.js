import pool from "../db.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/jwt.js";

/* SIGNUP */
export const signup = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1,$2,$3,$4)
       RETURNING id, name, email, role`,
      [name, email, hashedPassword, role || "USER"]
    );

    res.status(201).json({
      message: "User registered",
      user: result.rows[0]
    });

  } catch (error) {
    res.status(400).json({ error: "Email already exists" });
  }
};

/* SIGNIN */
export const signin = async (req, res) => {
  const { email, password } = req.body;

  const userResult = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  if (userResult.rows.length === 0) {
    return res.status(400).json({ error: "Invalid credentials" });
  }

  const user = userResult.rows[0];
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).json({ error: "Invalid credentials" });
  }

  const token = generateToken(user);

  res.json({
    message: "Login successful",
    token,
    role: user.role
  });
};
