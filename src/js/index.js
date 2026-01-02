import "../styles/main.css";
import "../styles/story.css";
import "../styles/story-detail.css";
import "../styles/new-story.css";
import "leaflet/dist/leaflet.css";
import "./app.js";

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("sw.bundle.js")
      .then(() => console.log("Service Worker registered!"))
      .catch((err) => console.log("Service Worker failed:", err));
  });
}
