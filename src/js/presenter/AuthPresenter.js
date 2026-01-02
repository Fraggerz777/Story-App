export default class AuthPresenter {
  constructor(view, model) {
    this.view = view;
    this.model = model;
  }

  async handleRegister(payload) {
    if (!payload.name || !payload.email || !payload.password) {
      this.view.showError("Semua field wajib diisi");
      return;
    }

    try {
      this.view.showLoading(true);
      const res = await this.model.register(payload);
      this.view.onRegisterSuccess(res.message || "Register berhasil");
    } catch (err) {
      this.view.showError(err.message || "Terjadi kesalahan");
    } finally {
      this.view.showLoading(false);
    }
  }

  async handleLogin(payload) {
    if (!payload.email || !payload.password) {
      this.view.showError("Email dan password wajib diisi");
      return;
    }

    try {
      this.view.showLoading(true);
      const res = await this.model.login(payload);

      const token = res?.token || res?.loginResult?.token || null;

      if (!token) throw new Error("Token tidak ditemukan");
      this.view.onLoginSuccess(token);
    } catch (err) {
      this.view.showError(err.message || "Login gagal");
    } finally {
      this.view.showLoading(false);
    }
  }
}
