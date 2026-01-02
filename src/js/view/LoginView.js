export default class LoginView {
  constructor() {
    this.presenter = null;
  }

  bindPresenter(presenter) {
    this.presenter = presenter;
  }

  render(container) {
    container.innerHTML = `
    <div class="container">
      <div class="card">
        <h1>Login</h1>

        <div id="msg" class="msg" aria-live="polite"></div>

        <form id="loginForm" novalidate>
          <div class="input-group">
            <label for="email">Email</label>
            <input id="email" type="email" placeholder="Email" required />
            <small class="error-text" id="emailError" aria-live="polite"></small>
          </div>

          <div class="input-group">
            <label for="password">Password</label>
            <input id="password" type="password" placeholder="Password" required />
            <small class="error-text" id="passwordError" aria-live="polite"></small>
          </div>

          <button id="btnLogin" type="submit">Login</button>
        </form>

        <div class="link">
          <a href="#/register">Belum punya akun? Register</a>
        </div>
      </div>
    </div>
  `;

    this._cacheElements();
    this._bindEvents();
  }

  _cacheElements() {
    this.email = document.getElementById("email");
    this.password = document.getElementById("password");
    this.btnLogin = document.getElementById("btnLogin");
    this.msg = document.getElementById("msg");

    this.emailError = document.getElementById("emailError");
    this.passwordError = document.getElementById("passwordError");
  }

  _bindEvents() {
    this.email.addEventListener("input", () => {
      this._validateEmail();
      this._clearGeneralError();
    });

    this.password.addEventListener("input", () => {
      this._validatePassword();
      this._clearGeneralError();
    });

    this.btnLogin.addEventListener("click", () => {
      const payload = {
        email: this.email.value.trim(),
        password: this.password.value,
      };

      const valid = this._validateEmail() && this._validatePassword();

      if (!valid) return;

      this.msg.textContent = "";
      this.presenter && this.presenter.handleLogin(payload);
    });
    const registerLink = document.querySelector(".link a");
    registerLink.addEventListener("click", (e) => {
      e.preventDefault();
      const href = e.currentTarget.getAttribute("href");

      if (document.startViewTransition) {
        document.startViewTransition(() => {
          location.hash = href;
        });
      } else {
        location.hash = href;
      }
    });
  }

  _validateEmail() {
    const emailValue = this.email.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
      this.email.classList.add("error");
      this.emailError.textContent = "Format email tidak valid";
      return false;
    }
    this.email.classList.remove("error");
    this.emailError.textContent = "";
    return true;
  }

  _validatePassword() {
    if (this.password.value.length < 6) {
      this.password.classList.add("error");
      this.passwordError.textContent = "Password minimal 6 karakter";
      return false;
    }
    this.password.classList.remove("error");
    this.passwordError.textContent = "";
    return true;
  }

  _clearGeneralError() {
    this.msg.textContent = "";
  }

  showLoading(isLoading) {
    this.btnLogin.disabled = isLoading;
    this.btnLogin.textContent = isLoading ? "Loading..." : "Login";
  }

  showError(message) {
    this.msg.textContent = message;
  }

  onLoginSuccess(token) {
    localStorage.setItem("token", token);

    if (document.startViewTransition) {
      document.startViewTransition(() => {
        location.hash = "#/stories";
      });
    } else {
      location.hash = "#/stories";
    }
  }
}
