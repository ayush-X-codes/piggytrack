import {
  addUserExpense,
  findUserExpense,
  getUserExpenes,
  getUserExpense,
  getUserIncomeExpense,
  removeUserExpense,
  updateUserExpense,
} from "../models/expenseModal.js";

import {
  totalExpense,
  totalIncome,
} from "../utils/totalExpense.js";

async function getAllExpense(req, res) {
  console.log("req object is: ", req)
  try {
    const userId = req.user.userId;


    const expense = await getUserExpense(userId);
    console.log("all expense are: " , expense)

    if (!expense) {
      res.status(404).json({ error: "No expense exits" });
      return;
    }

    const incomeExpense = await getUserIncomeExpense(userId, "income")
    const allExpense = await getUserExpenes(userId, "expense")
    
    const incomeTotal = totalIncome(incomeExpense);
    const expenseTotal = totalExpense(allExpense);
    

    res.status(200).json({ success: true, expense, incomeTotal , expenseTotal});
  } catch (err) {
    console.error("Error finding expenses: ", err);
  }
}

async function addNewExpense(req, res) {
  const userId = req.user.userId;
  const { title, amount, type, date } = req.body;

  if (!title || !amount || !type || !date) {
    res.status(400).json({ error: "All credentials are required" });
    return;
  }

  try {
    await addUserExpense(userId, title, amount, type, date);
    res
      .status(201)
      .json({ success: true, message: "Expense added successfully" });
  } catch (err) {
    console.error("Failed to add expense: ", err);
    res.status(500).json({ error: "Something went wrong. Please try again." });
  }
}

async function removeExpense(req, res) {
  const userId = req.user.userId;
  const expenseId = req.params.id;

  if (!expenseId) {
    res.status(400).json({ error: "expense id is required" });
    return;
  }

  const expense = await findUserExpense(userId, expenseId);

  if (!expense) {
    res.status(404).json({ error: "No expense found with this id" });
    return;
  }

  try {
    await removeUserExpense(userId, expenseId);
    res
      .status(200)
      .json({ success: true, message: "expense deleted successfully" });
  } catch (err) {
    console.log("Failed to delete expense: ", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

async function updateExpense(req, res) {
  const userId = req.user.userId;
  const expenseId = req.params.id;

  const { newTitle } = req.body;
  const { newAmount } = req.body;
  const { newType } = req.body;
  const { newDate } = req.body;

  if (!newTitle && !newAmount && !newType && !newDate) {
    res.status(400).json({ error: "At lest one field is required" });
    return;
  }

  if (!expenseId) {
    res.status(400).json({ error: "expense id is required" });
    return;
  }

  const expense = await findUserExpense(userId, expenseId);

  if (!expense) {
    res.status(404).json({ error: "No expense found with this id" });
    return;
  }

  try {
    const update = await updateUserExpense(
      newTitle,
      newAmount,
      newType,
      newDate,
      expenseId,
      userId,
    );

    res
      .status(200)
      .json({ success: true, message: "expense updated successfully" });
  } catch (err) {
    console.log("Failed to updated expense: ", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

export { addNewExpense, getAllExpense, removeExpense, updateExpense };
