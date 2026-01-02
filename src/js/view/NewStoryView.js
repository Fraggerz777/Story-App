import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default class NewStoryView {
  render(container) {
    container.innerHTML = `
      <section aria-labelledby="form-add-story-title">
        <form id="form-add-story" novalidate>
          <h2 id="form-add-story-title">Tambah Story Baru</h2>
         
          <fieldset>
            <legend>Deskripsi Story</legend>
            <label for="story-desc">Deskripsi:</label>
            <textarea id="story-desc" required aria-required="true" aria-describedby="desc-error"></textarea>
            <p class="error" id="error-desc" role="alert" aria-live="assertive"></p>
          </fieldset>

          <fieldset>
            <legend>Foto Story</legend>
            <label for="story-photo">Pilih Foto:</label>
            <input type="file" id="story-photo" accept="image/*" aria-required="true" aria-describedby="photo-error" />
            <p class="error" id="error-photo" role="alert" aria-live="assertive"></p>
          </fieldset>

          <fieldset>
            <legend>Lokasi Story</legend>
            <label>Pilih lokasi di peta:</label>
            <div id="map-add" tabindex="0"
                 aria-label="Peta untuk memilih lokasi story"
                 aria-describedby="map-instructions"></div>
            <span id="map-instructions" class="sr-only">
              Gunakan klik pada peta untuk memilih lokasi. 
            </span>

            
            <label for="story-lat">Latitude:</label>
            <input type="text" id="story-lat" readonly aria-describedby="error-loc" />

            <label for="story-lng">Longitude:</label>
            <input type="text" id="story-lng" readonly aria-describedby="error-loc" />

            <p class="error" id="error-loc" role="alert" aria-live="assertive"></p>
          </fieldset>

          <button type="submit" aria-label="Submit story baru">Submit</button>
        </form>
      </section>
    `;

    this.map = L.map("map-add", {
      minZoom: 1,
      maxZoom: 18,
      scrollWheelZoom: true,
    }).setView([0, 0], 1);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      noWrap: true,
    }).addTo(this.map);

    this.marker = null;

    this.map.on("click", (e) => {
      const { lat, lng } = e.latlng;
      if (this.marker) this.map.removeLayer(this.marker);
      this.marker = L.marker([lat, lng]).addTo(this.map);

      document.getElementById("story-lat").value = lat;
      document.getElementById("story-lng").value = lng;
    });
  }

  bindSubmit(handler) {
    document
      .getElementById("form-add-story")
      .addEventListener("submit", async (e) => {
        e.preventDefault();

        const descInput = document.getElementById("story-desc");
        const photoInput = document.getElementById("story-photo");
        const latInput = document.getElementById("story-lat");
        const lngInput = document.getElementById("story-lng");

        descInput.removeAttribute("aria-invalid");
        photoInput.removeAttribute("aria-invalid");

        document.getElementById("error-desc").textContent = "";
        document.getElementById("error-photo").textContent = "";
        document.getElementById("error-loc").textContent = "";

        const desc = descInput.value.trim();
        const lat = latInput.value;
        const lng = lngInput.value;
        const photo = photoInput.files[0];

        let hasError = false;

        if (!desc) {
          descInput.setAttribute("aria-invalid", "true");
          document.getElementById("error-desc").textContent =
            "Deskripsi wajib diisi";
          hasError = true;
        } else if (desc.length < 5) {
          descInput.setAttribute("aria-invalid", "true");
          document.getElementById("error-desc").textContent =
            "Deskripsi minimal 5 karakter";
          hasError = true;
        }

        if (!photo) {
          photoInput.setAttribute("aria-invalid", "true");
          document.getElementById("error-photo").textContent =
            "Foto wajib dipilih";
          hasError = true;
        } else if (!photo.type.startsWith("image/")) {
          photoInput.setAttribute("aria-invalid", "true");
          document.getElementById("error-photo").textContent =
            "File harus berupa gambar";
          hasError = true;
        }

        if (!lat || !lng) {
          document.getElementById("error-loc").textContent =
            "Tentukan lokasi dengan klik di peta";
          hasError = true;
        }

        if (hasError) return;

        if (document.startViewTransition) {
          document.startViewTransition(() => {
            handler({ desc, lat, lng, photo });
          });
        } else {
          handler({ desc, lat, lng, photo });
        }
      });
  }
}
