import db from '../config/db.js';

// Retrieve all users for the owner dashboard
export const getAllUsers = async () => {
  const result = await db.query(
    'SELECT id, name, email, role FROM users ORDER BY id'
  );

  return result.rows;
};

// Update a user's role
export const updateUserRole = async (userId, role) => {
  const allowedRoles = ['user', 'employee', 'owner'];

  if (!allowedRoles.includes(role)) {
    throw new Error('Invalid user role');
  }

  const result = await db.query(
    `UPDATE users
     SET role = $1
     WHERE id = $2
     RETURNING id, name, email, role`,
    [role, userId]
  );

  return result.rows[0];
};
