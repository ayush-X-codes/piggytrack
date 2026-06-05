import { checkAuth } from "./auth.js";
import { addExpensePage, initAddExpense } from "./pages/ExpenseForm.js";
import { getAllUserExpense, homePage } from "./pages/home.js";
import { initLogin, loginPage } from "./pages/login.js";
import { initRegister, registerPage } from "./pages/register.js";

const routes = {
  "/register": {
    render: registerPage,
    protected: false,
    init: initRegister,
  },

  "/login": {
    render: loginPage,
    protected: false,
    init: initLogin,
  },

  "/": {
    render: homePage,
    protected: true,
    init: getAllUserExpense
  },

  "/add-expense": {
    render: addExpensePage,
    protected: true,
    init: initAddExpense
  },
};

async function router() {
  const path = window.location.pathname;
  const route = routes[path];

  if (!route) {
    document.getElementById("app").innerHTML = `<p>404 - Page Not Found</p>`;
    return;
  }

  if (route.protected) {
    const user = await checkAuth();

    if (!user) {
      history.pushState(null, "", "/login");
      return;
    }
  }

  document.getElementById("app").innerHTML = route.render();

  if (route.init) {
    route.init();
  }
}

export { router };
