

function totalIncome(income) {
  const incomeAmount = income.map(inc => Number(inc.amount))

  const totalIncomeAmount = incomeAmount.reduce((sum, current) => sum + current, 0);
  return totalIncomeAmount;
}

function totalExpense(expense) {
  const expenseAmount = expense.map(exp => Number(exp.amount))

  const totalExpenseAmount = expenseAmount.reduce((sum, current) => sum + current, 0);
  return totalExpenseAmount;
}

export { totalIncome, totalExpense };
