import { api } from "../data/api.js";

export default class StoryModel {
  // Ambil semua story langsung dari API
  async getAllStories() {
    try {
      const token = localStorage.getItem("token");
      const data = await api.getStories(token);
      return data.listStory;
    } catch (err) {
      console.error("Gagal fetch stories dari API", err);
      return []; // fallback kosong
    }
  }

  async getStoryDetail(id) {
    try {
      const token = localStorage.getItem("token");
      return await api.getStoryDetail(token, id);
    } catch (err) {
      console.error("Gagal fetch detail story dari API", err);
      return null; // fallback kosong
    }
  }

  async addStory({ desc, lat, lng, photo }) {
    try {
      const token = localStorage.getItem("token");
      await api.addStory(token, {
        description: desc,
        lat,
        lon: lng,
        photo,
      });
    } catch (err) {
      console.error("Gagal tambah story ke API", err);
      throw err;
    }
  }

  async deleteStory(id) {
    try {
      const token = localStorage.getItem("token");
      await api.deleteStory(token, id);
    } catch (err) {
      console.error("Gagal hapus story di API", err);
      throw err;
    }
  }

  // Notification
  async subscribeNotification(subscription) {
    const token = localStorage.getItem("token");
    return api.subscribeNotification(token, subscription);
  }

  async unsubscribeNotification(endpoint) {
    const token = localStorage.getItem("token");
    return api.unsubscribeNotification(token, endpoint);
  }
}
