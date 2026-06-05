import { addUserExpense } from "../api.js";
import { loadCSS } from "../utils/loadCSS.js";

function addExpensePage() {
  
      loadCSS("/assets/css/pages/ExpenseForm.css");
  return `
    <main class="exp-form">
        <form class="modern-form">
  <div class="form-title">Add New Expense</div>

  <div class="form-body">
    <div class="input-group">
      <div class="input-wrapper">
        <input required="" placeholder="Title" class="form-input" type="text" id="title"/>
      </div>
    </div>

    <div class="input-group">
      <div class="input-wrapper">
        <input
          required=""
          placeholder="Amount"
          class="form-input"
          type="number"
          id="amount"
        />
      </div>
    </div>

    <div class="input-group">
      <div class="input-wrapper">
        <select name="type" id="type" class="form-input">
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>
    </div>

    <div class="input-group">
      <div class="input-wrapper">
        <input
          required=""
          placeholder="Amount"
          class="form-input"
          type="date"
          id="date"
        />
      </div>
    </div>
  </div>

  <button class="submit-button" type="submit">
    <span class="button-text">+ Add Expnese</span>
    <div class="button-glow"></div>
  </button>

  <div class="form-footer">
    <a class="login-link" href="/">
      See all expense? <span>Here</span>
    </a>
  </div>
</form>

    </main>
    `
}

async function initAddExpense() {
  const form = document.querySelector(".modern-form");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const amount = document.getElementById("amount").value;
    const type = document.getElementById("type").value;
    const date = document.getElementById("date").value;
    const errorEl = document.getElementById("err");

    if (!title || !amount || !type || !date) {
      alert("All fields are required");
      return;
    }

    try {
      const addExpense = addUserExpense(title, amount, type, date);

      if (!addExpense.success) {
        alert("Expense added successfully");
      } else {
        errorEl.textContent =
          addExpense.error || "Failed to add expense. Please try again";
      }

      ((title.value = ""),
        (amount.value = ""),
        (type.value = ""),
        (date.value = ""));

      alert("expense added successfully");
    } catch (error) {
      console.error("Expense add error: ", error);
    }
  });
}

export { addExpensePage, initAddExpense };


{
  /* <form id="addExpenseForm">
            <p className="err"></p>
            <label htmlFor="title">Title</label>
            <input type="text" name="title" id="title" placeholder="your epxense title" />
            <label htmlFor="amount">Amount</label>
            <input
            type="number"
            name="amount"
            id="amount"
            placeholder="enter your amount"
            />
            <select name="type" id="type">
                <option value="expense">Expense</option>
                <option value="income">Income</option>
            </select>
            <label htmlFor="date">Date</label>
            <input type="date" name="date" id="date" placeholder="enter expense date" />
            <button type="submit">+ Add Expnese</button>
        </form>
        <a href="/">View all expenses</a> */
}
