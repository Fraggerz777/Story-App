import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIconUrl from "leaflet/dist/images/marker-icon.png";
import markerShadowUrl from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl: markerIconUrl,
  shadowUrl: markerShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

export default class StoryListView {
  render(container) {
    container.innerHTML = `
        <section class="story-map">
          <div id="map" style="height: 400px; margin-bottom: 1rem;" tabindex="0" aria-label="Peta lokasi story"></div>
          <div class="story-list">
            <button id="btn-add-story" aria-label="Tambah story baru">Tambah Story Baru</button>
            <button id="btn-subscribe" aria-label="Aktifkan notifikasi">Aktifkan Notifikasi</button>
            <h2 id="stories-header">All Stories</h2>
            <ul id="stories-container" aria-labelledby="stories-header" class="story-grid"></ul>
          </div>
        </section>
    `;

    this.map = L.map("map").setView([-2.548926, 118.0148634], 3);

    const osm = L.tileLayer(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      { attribution: "&copy; OpenStreetMap contributors" }
    ).addTo(this.map);

    const satellite = L.tileLayer(
      "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
      { attribution: "&copy; OpenTopoMap contributors" }
    );

    this.layerControl = L.control
      .layers({ OpenStreetMap: osm, Satellite: satellite })
      .addTo(this.map);

    this.markers = L.layerGroup().addTo(this.map);
    this.activeMarker = null;
  }

  bindAddStory(handler) {
    const btn = document.getElementById("btn-add-story");
    btn.addEventListener("click", async () => {
      if (document.startViewTransition) {
        document.startViewTransition(() => handler());
      } else {
        handler();
      }
    });
  }

  bindSubscribeButton(handler) {
    const btn = document.getElementById("btn-subscribe");
    if (!btn) return;
    btn.addEventListener("click", () => handler());
  }

  updateSubscribeButton(isSubscribed) {
    const btn = document.getElementById("btn-subscribe");
    if (!btn) return;
    btn.textContent = isSubscribed
      ? "Matikan Notifikasi"
      : "Aktifkan Notifikasi";
  }

  showAlert(message) {
    alert(message);
  }

  showStories(stories) {
    const container = document.getElementById("stories-container");
    container.innerHTML = stories
      .map((s) => {
        const date = s.createdAt ? new Date(s.createdAt) : null;
        const formattedDate = date
          ? date.toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })
          : "-";

        return `
          <li class="story-card" data-id="${s.id}" tabindex="0" role="button">
            <img src="${s.photoUrl}" alt="Foto story ${s.name}" />
            <h3>${s.name}</h3>
            <p class="story-date">${formattedDate}</p>
            <p>${s.description.slice(0, 60)}...</p>
            <button class="btn-bookmark" aria-label="Bookmark story">Save</button>
          </li>
        `;
      })
      .join("");

    this.markers.clearLayers();
    this.markerMap = {};

    stories.forEach((s) => {
      const lat = Number(s.lat);
      const lng = Number(s.lon || s.lng);

      if (!isNaN(lat) && !isNaN(lng)) {
        const marker = L.marker([lat, lng])
          .bindPopup(`<strong>${s.name}</strong><br>${s.description}`)
          .addTo(this.markers);

        this.markerMap[s.id] = marker;

        marker.on("click", () => {
          this.highlightMarker(marker);
          const card = document.querySelector(`.story-card[data-id="${s.id}"]`);
          if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
            card.classList.add("highlight");
            setTimeout(() => card.classList.remove("highlight"), 1500);
          }
        });
      }
    });

    const allCoords = stories
      .filter((s) => !isNaN(Number(s.lat)) && !isNaN(Number(s.lon || s.lng)))
      .map((s) => [Number(s.lat), Number(s.lon || s.lng)]);

    if (allCoords.length) {
      this.map.fitBounds(allCoords, { padding: [50, 50] });
    }

    container.querySelectorAll(".story-card").forEach((card) => {
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          card.click();
          e.preventDefault();
        }
      });
    });
  }

  bindBookmarkClick(handler) {
    document.querySelectorAll(".btn-bookmark").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const card = e.target.closest(".story-card");
        if (card) {
          const id = card.dataset.id;
          handler(id, card);
        }
        e.stopPropagation();
      });
    });
  }

  updateBookmarkButton(card, isBookmarked) {
    const btn = card.querySelector(".btn-bookmark");
    if (btn) btn.textContent = isBookmarked ? "Remove" : "Save";
  }

  bindStoryClick(handler) {
    document
      .getElementById("stories-container")
      .addEventListener("click", (e) => {
        const card = e.target.closest(".story-card");
        if (card) {
          const id = card.dataset.id;
          const marker = this.markerMap[id];

          if (marker) {
            this.highlightMarker(marker);
            marker.openPopup();
          }

          if (document.startViewTransition) {
            document.startViewTransition(() => handler(id));
          } else {
            handler(id);
          }
        }
      });
  }

  highlightMarker(marker) {
    if (this.activeMarker && this.activeMarker !== marker) {
      this.activeMarker.setIcon(DefaultIcon);
    }

    const icon = L.icon({
      iconUrl: markerIconUrl,
      shadowUrl: markerShadowUrl,
      iconSize: [35, 56],
      iconAnchor: [17, 56],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });

    marker.setIcon(icon);
    this.activeMarker = marker;
  }
}
