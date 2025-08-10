import pool from "../db";

export async function logAudit(
  userId: number,
  action: string,
  messageId: number | null = null
) {
  try {
    await pool.query(
      `INSERT INTO audit_logs (user_id, action, message_id) VALUES ($1, $2, $3)`,
      [userId, action, messageId]
    );
  } catch (err) {
    console.error("Error logging audit:", err);
  }
}

export async function getAuditLogs() {
  try {
    const result = await pool.query(`
      SELECT a.*, u.user_name, m.content AS message_content
      FROM audit_logs a
      JOIN users u ON a.user_id = u.id
      LEFT JOIN messages m ON a.message_id = m.id
      ORDER BY a.created_at DESC
    `);
    return result.rows || []; 
  } catch (err) {
    console.error("Error fetching audit logs:", err);
    throw new Error("Failed to fetch audit logs from database");
  }
}