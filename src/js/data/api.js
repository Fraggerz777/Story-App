const BASE_URL = "https://story-api.dicoding.dev/v1";

export const api = {
  async register({ name, email, password }) {
    const res = await fetch(`${BASE_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Gagal register");
    return data;
  },

  async login({ email, password }) {
    const res = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Gagal login");
    return data;
  },

  async getStories(token) {
    const res = await fetch(`${BASE_URL}/stories`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (!res.ok)
      throw new Error(data.message || "Gagal mengambil data stories");
    return data;
  },

  async getStoryDetail(token, id) {
    const res = await fetch(`${BASE_URL}/stories/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (!res.ok)
      throw new Error(data.message || "Gagal mengambil detail story");
    return data.story;
  },

  async addStory(token, { description, lat, lon, photo }) {
    const formData = new FormData();
    formData.append("description", description);
    formData.append("lat", lat);
    formData.append("lon", lon);
    formData.append("photo", photo);

    const res = await fetch(`${BASE_URL}/stories`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Gagal menambahkan story");
    return data;
  },

  async subscribeNotification(token, subscription) {
    const res = await fetch(`${BASE_URL}/notifications/subscribe`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        endpoint: subscription.endpoint,
        keys: {
          p256dh: subscription.keys.p256dh,
          auth: subscription.keys.auth,
        },
      }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Gagal subscribe notifikasi");
    return data;
  },

  async unsubscribeNotification(token, endpoint) {
    const res = await fetch(`${BASE_URL}/notifications/subscribe`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ endpoint }),
    });

    const data = await res.json();
    if (!res.ok)
      throw new Error(data.message || "Gagal unsubscribe notifikasi");
    return data;
  },
};
