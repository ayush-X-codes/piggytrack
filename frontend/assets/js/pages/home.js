import { getUserExpense, removeUserExpense, updateUserExpense } from "../api.js";
import { loadCSS } from "../utils/loadCSS.js";

function homePage() {
  loadCSS("/assets/css/pages/home.css");

  return `
    <main class="home-wrapper">
    <h1 class="home-h1">PiggyTack: Track It, Don't Lose It.</h1>
    <div class="home-inner">
        <div class="btn-box">
            <button class="primary-btn">
                <a href="/add-expense">+ Add</a>
            </button>
        </div>
        <div class="all-expense">
        </div>
        </div>
    </main>
    `;
}




async function getAllUserExpense() {
  try {
    const userExpense = await getUserExpense();
    if (!userExpense.success) {
      return alert("Failed to load all expense");
    }

    document.querySelector(".all-expense").innerHTML = await renderAllExpense(
      userExpense.expense,
      userExpense.expenseTotal,
      userExpense.incomeTotal,
    );

    initupdateExp();
    initUpdateExp()
  } catch (err) {
    console.error("Loading expense error: ", err);
  }
}

async function renderAllExpense(expenses, totalExpense, totalIncome) {
  if (expenses.length === 0) {
    return `<p>No expenses yet. Add your expense</p>`;
  }

  return `
    <div class="overall-expense">
            <div>
                <h2 class="home-h2 red">Total Expense</h2>
                <p class="t-amount ">$${totalExpense}</p>
            </div>
            <div>
                <h2 class="home-h2 green">Total Income</h2>
                <p class="t-amount">$${totalIncome}</p>
            </div>
        </div>
    <div class="card-grid">
    ${expenses
      .map((expense) => {
        return `<div class="card">
                <div class="card-inner">
                    <div>
                        <p id="exp-title">${expense.title}</p>
                        <p id="exp-date">${expense.date.split("T")[0]}</p>
                    </div>
                    <div>
                        <p id="exp-amount">$${expense.amount}</p>
                        <p class="exp-type ${expense.type === "income" ? "income" : "expense"}">${expense.type}</p>
                    </div>
                </div>
                <div class="btn-actions">
                    <button class="btn-delete" data-id="${expense.id}">Delete</button>
                    <button class="btn-update" data-id="${expense.id}">Update</button>
                </div>
            </div> `;
      })
      .join("")}
    </div>
  `;
}

function initupdateExp() {
  const container = document.querySelector(".all-expense");

  container.addEventListener("click", async (e) => {
    if (!e.target.classList.contains("btn-delete")) return;

    const updateId = e.target.dataset.id;

    if (!updateId) return alert("Something went wrong");

    try {
      const remove = await removeUserExpense(updateId);

      if (!remove.success) return alert("failed to deleted expense");

      alert("Expense deleted successfully");

      await getAllUserExpense();
    } catch (err) {
      console.log("Expense update error:", err);
    }
  });
}


function initUpdateExp() {
  const container = document.querySelector(".all-expense");

  container.addEventListener("click", async (e) => {
    if (!e.target.classList.contains("btn-update")) return;


    const title = document.getElementById("exp-title").innerText;
    console.log("old title is: ", title)
    const amountText = document.getElementById("exp-amount").innerText;
    const amount = amountText.replace(/[$!:]/g, "");
    console.log(amount)
    const type = document.querySelector(".exp-type").innerText;
    const date = document.getElementById("exp-date").innerText;

    const newTitle = prompt("Enter new titile", title);
    const newAmount = prompt("Enter new amount", amount);
    const newType = prompt("Enter new type", type);
    const newDate = prompt("Enter new date", date);

    const updateId = e.target.dataset.id;

    if (!updateId) return alert("Something went wrong");

    try {
      const update = await updateUserExpense(updateId, newTitle, newAmount, newType, newDate);


      if (!update.success) return alert("failed to update expense");

      alert("Expense updated successfully");

      await getAllUserExpense();
    } catch (err) {
      console.log("Expense update error:", err);
    }
  });
}



export { homePage, getAllUserExpense };
