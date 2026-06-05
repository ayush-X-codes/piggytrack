import { pool } from "../config/db.js";

async function findExistingUser(email) {
  const query = `
    SELECT * FROM users 
    WHERE email = $1 
    `;

  const result = await pool.query(query, [email]);
  return result.rows[0];
}

async function createNewUser(email, hashPassword) {
  const query = `
   INSERT INTO users(email, hash_password) VALUES ($1, $2)
   RETURNING *
    `;

  const result = await pool.query(query, [email, hashPassword]);
  return result.rows;
}

export { findExistingUser, createNewUser };
