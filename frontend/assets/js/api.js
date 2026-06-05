const BASE_URL = "http://localhost:3000";

async function loginUserAccount(email, password) {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
   
    return data;
  } catch (err) {
    console.log("Loging error: ", err);
  }
}

async function createUserAccount(email, password) {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    return data;
  } catch (err) {
    console.log("registration error: ", err);
  }
}

async function addUserExpense(title, amount, type, date) {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/expense`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({ title, amount, type, date }),
    });

    const data = await response.json();

    return data;
  } catch (err) {
    console.log("add expense error: ", err);
  }
}

async function getUserExpense() {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/expense`, {
      method: "GET",
    });

    const data = await response.json();

    return data;
  } catch (err) {
    console.log("get all expense error: ", err);
  }
}

async function removeUserExpense(id) {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/expense/${id}`, {
      method: "DELETE",
    });

    const data = await response.json();

    return data;
  } catch (err) {
    console.log("delete expense error: ", err);
  }
}

async function updateUserExpense(id, newTitle, newAmount, newType, newDate) {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/expense/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({newTitle, newAmount, newType, newDate})
    });

    const data = await response.json();

    return data;
  } catch (err) {
    console.log("delete expense error: ", err);
  }
}

export {
  loginUserAccount,
  createUserAccount,
  addUserExpense,
  getUserExpense,
  removeUserExpense,
  updateUserExpense,
};
