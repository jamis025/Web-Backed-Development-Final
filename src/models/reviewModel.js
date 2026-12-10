import db from '../config/db.js';
export const getAllReviewsAdmin = async () => {
  const sql = `
    SELECT r.*, u.first_name, u.last_name, v.year, v.make, v.model
    FROM reviews r
    JOIN users u ON r.user_id = u.user_id
    JOIN vehicles v ON r.vehicle_id = v.vehicle_id
    ORDER BY r.created_at DESC;
  `;
  const res = await db.query(sql);
  return res.rows;
};
