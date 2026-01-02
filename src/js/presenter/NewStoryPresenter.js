export default class NewStoryPresenter {
  constructor(view, model, onSuccess) {
    this.view = view;
    this.model = model;
    this.onSuccess = onSuccess;
  }

  init() {
    this.view.render(document.getElementById("app"));
    this.view.bindSubmit(this.handleSubmit.bind(this));
  }

  async handleSubmit(data) {
    try {
      await this.model.addStory(data);
      this.onSuccess();
    } catch (err) {
      console.error(err);
      alert(err.message || "Gagal menambahkan story");
    }
  }
}
