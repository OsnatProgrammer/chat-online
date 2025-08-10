import pool from "../db";
import bcrypt from "bcrypt";

export async function registerUser(user_name: string, password: string) {
  const existingUser = await pool.query("SELECT * FROM users WHERE user_name = $1", [user_name]);
  if (existingUser.rows.length > 0) {
    const error = new Error("שם המשתמש כבר קיים");
    (error as any).status = 400;
    throw error;
  }
  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    "INSERT INTO users (user_name, password, role) VALUES ($1, $2, $3) RETURNING id, user_name, role",
    [user_name, hashedPassword, "user"]
  );
  return result.rows[0]; 
}

export async function authenticateUser(user_name: string, password: string) {
  const result = await pool.query("SELECT * FROM users WHERE user_name = $1", [user_name]);
  if (result.rows.length === 0) {
    const error = new Error("פרטי התחברות שגויים");
    (error as any).status = 400;
    throw error;
  }
  const user = result.rows[0];

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const error = new Error("פרטי התחברות שגויים");
    (error as any).status = 400;
    throw error;
  }
  return user;
}
