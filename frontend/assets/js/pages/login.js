import { loginUserAccount } from "../api.js";
import { loadCSS } from "../utils/loadCSS.js";


function loginPage() {
      loadCSS("/assets/css/pages/login.css");
    return `
       <div class="login-wrapper">
            <div id="login">
                <div class="login-box">
                    <h1 class="login-h1">Welcome to PiggyTrack</h1>
                    <p id="err"></p>
                    <form id="loginForm">
                        <label htmlFor="email">Email</label>
                        <input type="email" placeholder="you@gmail.com" id="email" class="inp-login"/>
                        <label htmlFor="password">Password</label>
                        <input type="password" placeholder="Your Password" id="password" class="inp-login"/>
                        <button class="login-btn" type="submit">
                            Sign in
                        </button>
                    </form>
                    <p class="login-para">New here ? <a href="/register">Create a account</a></p>
                </div>
            </div>
       </div>
    `;
}



function initLogin() {
    const form = document.getElementById("loginForm");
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
            const logging = await loginUserAccount(email, password);

            if (logging.success) {
                alert("login successfully");
                window.location.href = "/";
            } else {
                errorEl.textContent = logging.error || "Login Failded";
            }
        } catch (err) {
            console.error("Loging failure error: ", err);
        }
    });
}


export { loginPage, initLogin };
