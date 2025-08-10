import pool from "../db";

export async function getMessagesFiltered(
  keyword?: string,
  from?: string,
  to?: string
) {
  let baseQuery = `
    SELECT m.*, u.user_name
    FROM messages m
    JOIN users u ON m.user_id = u.id
  `;
  const params: any[] = [];
  const conditions: string[] = [];
  let paramIndex = 1;

  if (keyword) {
    conditions.push(`m.content ILIKE $${paramIndex}`);
    params.push(`%${keyword}%`);
    paramIndex++;
  }
  if (from) {
    conditions.push(`m.created_at >= $${paramIndex}`);
    params.push(new Date(from).toISOString());
    paramIndex++;
  }
  if (to) {
    conditions.push(`m.created_at <= $${paramIndex}`);
    params.push(new Date(to).toISOString());
    paramIndex++;
  }

  if (conditions.length > 0) {
    baseQuery += ` WHERE ` + conditions.join(" AND ");
  }

  baseQuery += ` ORDER BY m.created_at ASC`;

  const result = await pool.query(baseQuery, params);
  return result.rows;
}

export async function createMessage(user_id: number, content: string) {
  try {
    const result = await pool.query(
      `WITH new_message AS (
        INSERT INTO messages (user_id, content, created_at, edited_at, deleted)
        VALUES ($1, $2, NOW(), NULL, FALSE)
        RETURNING *
      )
      SELECT nm.*, u.user_name
      FROM new_message nm
      JOIN users u ON nm.user_id = u.id`,
      [user_id, content]
    );

    return result.rows[0];
  } catch (error) {
    console.error("Error creating message:", error);
    throw error;
  }
}

export async function updateMessage(
  messageId: number,
  user_id: number,
  content: string
) {
  const result = await pool.query(
    `WITH updated_message AS (
      UPDATE messages SET content = $1, edited_at = NOW()
      WHERE id = $2 AND user_id = $3 AND deleted = FALSE
      RETURNING *
    )
    SELECT um.*, u.user_name
    FROM updated_message um
    JOIN users u ON um.user_id = u.id`,
    [content, messageId, user_id]
  );

  if (result.rows.length === 0) return null;

  return result.rows[0];
}

export async function deleteMessage(messageId: number, user_id: number) {
  const result = await pool.query(
    `UPDATE messages SET deleted = TRUE WHERE id = $1 AND user_id = $2 RETURNING id`,
    [messageId, user_id]
  );
  return result.rows.length > 0;
}
