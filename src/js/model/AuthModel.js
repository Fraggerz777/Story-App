import { api } from "../data/api.js";

export default class AuthModel {
  async register(payload) {
    return await api.register(payload);
  }

  async login(payload) {
    return await api.login(payload);
  }

  async getStories(token) {
    return await api.getStories(token);
  }
}
