import { addBookmark, deleteBookmark, isBookmarked } from "../idb.js";
class StoryListPresenter {
  constructor(view, model, navigateToDetail) {
    this.view = view;
    this.model = model;
    this.navigateToDetail = navigateToDetail;
  }

  async init() {
    this.view.render(document.getElementById("app"));

    try {
      const stories = await this.model.getAllStories();
      this.view.showStories(stories);
      this.view.bindBookmarkClick((id, card) => this.toggleBookmark(id, card));
      this.view.bindStoryClick(this.navigateToDetail);

      await this.updateSubscribeButton();
      this.view.bindSubscribeButton(() => this.handleToggleSubscription());
    } catch (err) {
      console.error(err);
      this.view.showError?.("Gagal memuat stories");
    }
  }
  async toggleBookmark(id, card) {
    try {
      const bookmarked = await isBookmarked(id);
      if (bookmarked) {
        await deleteBookmark(id);
        this.view.updateBookmarkButton(card, false);
      } else {
        const story = (await this.model.getAllStories()).find(
          (s) => s.id === id
        );
        if (story) {
          await addBookmark(story);
          this.view.updateBookmarkButton(card, true);
        }
      }
    } catch (err) {
      console.error("Error toggle bookmark:", err);
      this.view.showAlert("Gagal menambahkan bookmark.");
    }
  }

  async updateSubscribeButton() {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();
    if (subscription) {
      this.view.updateSubscribeButton(true);
    } else {
      this.view.updateSubscribeButton(false);
    }
  }

  async handleToggleSubscription() {
    try {
      const registration = await navigator.serviceWorker.ready;
      const currentSubscription =
        await registration.pushManager.getSubscription();

      if (currentSubscription) {
        await this.model.unsubscribeNotification(currentSubscription.endpoint);
        await currentSubscription.unsubscribe();
        this.view.showAlert("Berhasil berhenti berlangganan notifikasi.");
        this.view.updateSubscribeButton(false);
        return;
      }

      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        this.view.showAlert("Izin notifikasi ditolak.");
        return;
      }

      const newSubscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey:
          "BCCs2eonMI-6H2ctvFaWg-UYdDv387Vno_bzUzALpB442r2lCnsHmtrx8biyPi_E-1fSGABK_Qs_GlvPoJJqxbk",
      });

      const subJSON = newSubscription.toJSON();
      await this.model.subscribeNotification(subJSON);

      this.view.showAlert("Berhasil berlangganan notifikasi!");
      this.view.updateSubscribeButton(true);
    } catch (err) {
      console.error("Error toggle subscription:", err);
      this.view.showAlert("Terjadi kesalahan saat mengatur notifikasi.");
    }
  }
}

export default StoryListPresenter;
