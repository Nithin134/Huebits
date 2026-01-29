import jwt from "jsonwebtoken";

export const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, role: user.role },
    "JWT_SECRET_KEY",
    { expiresIn: "1d" }
  );
};
