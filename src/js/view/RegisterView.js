export default class RegisterView {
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
        <h1>Register</h1>

        <div id="msg" class="msg" aria-live="polite"></div>

        <form id="registerForm" novalidate>
          <div class="form-group">
            <label for="name">Full Name</label>
            <input id="name" type="text" placeholder="Full Name" required />
            <small id="nameError" class="error-text" aria-live="polite"></small>
          </div>

          <div class="form-group">
            <label for="email">Email</label>
            <input id="email" type="email" placeholder="Email" required />
            <small id="emailError" class="error-text" aria-live="polite"></small>
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input id="password" type="password" placeholder="Password" required />
            <small id="passwordError" class="error-text" aria-live="polite"></small>
          </div>

          <button id="btnRegister" type="submit">Register</button>
        </form>

        <div class="link">
          <a href="#/login">Sudah punya akun? Login</a>
        </div>
      </div>
    </div>
  `;

    this._cacheElements();
    this._bindEvents();
  }
  _cacheElements() {
    this.name = document.getElementById("name");
    this.email = document.getElementById("email");
    this.password = document.getElementById("password");
    this.btnRegister = document.getElementById("btnRegister");
    this.msg = document.getElementById("msg");

    this.nameError = document.getElementById("nameError");
    this.emailError = document.getElementById("emailError");
    this.passwordError = document.getElementById("passwordError");
  }

  _bindEvents() {
    this.name.addEventListener("input", () => {
      this._validateName();
      this._clearGeneralError();
    });
    this.email.addEventListener("input", () => {
      this._validateEmail();
      this._clearGeneralError();
    });
    this.password.addEventListener("input", () => {
      this._validatePassword();
      this._clearGeneralError();
    });

    this.btnRegister.addEventListener("click", () => {
      const payload = {
        name: this.name.value.trim(),
        email: this.email.value.trim(),
        password: this.password.value,
      };

      const valid =
        this._validateName() &&
        this._validateEmail() &&
        this._validatePassword();

      if (!valid) return;

      this.msg.textContent = "";
      this.presenter && this.presenter.handleRegister(payload);
    });

    const link = document.querySelector(".link a");
    link.addEventListener("click", (e) => {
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

  _validateName() {
    if (this.name.value.trim().length < 3) {
      this.nameError.textContent = "Nama minimal 3 karakter";
      return false;
    }
    this.nameError.textContent = "";
    return true;
  }

  _validateEmail() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email.value.trim())) {
      this.emailError.textContent = "Format email tidak valid";
      return false;
    }
    this.emailError.textContent = "";
    return true;
  }

  _validatePassword() {
    if (this.password.value.length < 6) {
      this.passwordError.textContent = "Password minimal 6 karakter";
      return false;
    }
    this.passwordError.textContent = "";
    return true;
  }

  _clearGeneralError() {
    this.msg.textContent = "";
  }

  showLoading(isLoading) {
    this.btnRegister.disabled = isLoading;
    this.btnRegister.textContent = isLoading ? "Loading..." : "Register";
  }

  showError(message) {
    this.msg.textContent = message;
  }

  onRegisterSuccess(message) {
    alert(message || "Register sukses. Silakan login.");

    if (document.startViewTransition) {
      document.startViewTransition(() => {
        location.hash = "#/login";
      });
    } else {
      location.hash = "#/login";
    }
  }
}
