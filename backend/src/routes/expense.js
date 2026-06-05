import express from "express";
import { addNewExpense, getAllExpense, removeExpense, updateExpense } from "../controller/expenseController.js";
const router = express.Router();

router.get("/", getAllExpense);
router.post("/", addNewExpense);
router.put("/:id", updateExpense);
router.delete("/:id", removeExpense);



export default router