import pool from "../db";
import { getOnlineUsersList } from "../socket";

export async function getAllUsers() {
  const result = await pool.query(`
    SELECT id, user_name
    FROM users
    ORDER BY user_name
  `);
  return result.rows;
}

export const getOnlineUsers = async () => {
  try {
    const users = await getOnlineUsersList();
    return users;
  } catch (err) {
    console.error("Error getting online users:", err);
    throw err;
  }
};