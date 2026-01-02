export default class StoryDetailPresenter {
  constructor(view, model, navigateBack, storyId) {
    this.view = view;
    this.model = model;
    this.navigateBack = navigateBack;
    this.storyId = storyId;
  }

  async init() {
    this.view.render(document.getElementById("app"));

    try {
      const story = await this.model.getStoryDetail(this.storyId);

      this.view.showStoryDetail(story);

      this.view.bindBackClick(this.navigateBack);
    } catch (err) {
      console.error(err);
      this.view.showError?.("Gagal memuat detail story");
    }
  }
}
