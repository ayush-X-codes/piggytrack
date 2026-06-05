import { pool } from "../config/db.js";

async function getUserExpense(userId) {
  const query = `
    SELECT id, title, amount, type, date, created_at FROM expense 
    WHERE user_id = $1 
    `;

  const result = await pool.query(query, [userId]);
  return result.rows;
}

async function addUserExpense(userId, title, amount, type, date) {
  const query = `
    INSERT INTO expense (user_id, title, amount, type, date)
    VALUES ($1, $2, $3, $4, $5);
    `;

  await pool.query(query, [userId, title, amount, type, date]);
}

async function findUserExpense(userId, expenseId) {
  const query = `
    SELECT title, amount, type, date, created_at FROM expense 
    WHERE user_id = $1 AND id = $2
    `;

  const result = await pool.query(query, [userId, expenseId]);
  return result.rows[0];
}

async function removeUserExpense(userId, expenseId) {
  const query = `
    DELETE FROM expense 
    WHERE user_id = $1 AND id = $2
    `;

  const result = await pool.query(query, [userId, expenseId]);
  return result.rows;
}

async function updateUserExpense(
  newTitle,
  newAmount,
  newType,
  newDate,
  expenseId,
  userId,
) {
  const query = `
    UPDATE expense 
    SET title = $1, amount = $2, type = $3, date = $4
    WHERE user_id = $5 AND id = $6

    RETURNING *
    `;

  const result = await pool.query(query, [
    newTitle,
    newAmount,
    newType,
    newDate,
    userId,
    expenseId,
  ]);
  return result.rows[0];
}


async function getUserIncomeExpense(userId, type) {
  const query = `
    SELECT  amount, type FROM expense 
    WHERE user_id = $1 AND type = $2
    `;

  const result = await pool.query(query, [userId, type]);
  return result.rows;
}


async function getUserExpenes(userId, type) {
  const query = `
    SELECT  amount, type FROM expense 
    WHERE user_id = $1 AND type = $2
    `;

  const result = await pool.query(query, [userId, type]);
  return result.rows;
}


export {
  addUserExpense,
  getUserExpense,
  findUserExpense,
  removeUserExpense,
  updateUserExpense,
  getUserIncomeExpense,
  getUserExpenes
};
