import { createUserAccount } from "../api.js";
import { loadCSS } from "../utils/loadCSS.js";

function registerPage() {
   loadCSS("/assets/css/pages/register.css");
  return `
  <div class="register-wrapper">
    <div class="register">
      <div class="register-box">
        <h1 class="reg-h1">Registesr to PiggyTrack</h1>
        <form id="registerForm">
            <label htmlFor="email">Email</label>
            <input type="email" placeholder="you@gmail.com" id="email" class="inp-register"/>
            <label htmlFor="password">Password</label>
            <input type="password" placeholder="Your Password" id="password" class="inp-register"/>
            <button type="submit" class="btn-register">
                Create new account
            </button>
        </form>
        <p class="reg-para">Already have an account ? <a href="/login">Sign up</a></p>
        </div>
      </div>
    </div>
    `;
}



function initRegister() {
  const form = document.getElementById("registerForm");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const errorEl = document.getElementById("err");

    if (!email || !password) {
      alert("All credentials are required");
      return;
    }

    try {
      const register = await createUserAccount(email, password);

      if (register.success) {
        alert("account created successfully");
        window.location.href = "/login";
      } else {
        errorEl.textContent = register.error || "Registration Failded";
      }
    } catch (err) {
      console.error("Loging failure error: ", err);
    }
  });
}

export { registerPage, initRegister };
