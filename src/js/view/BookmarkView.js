export default class BookmarkView {
  render(container) {
    container.innerHTML = `
      <section class="story-list">
        <h2 id="bookmarks-header">Bookmarks</h2>
        <ul id="stories-container" aria-labelledby="bookmarks-header"></ul>
      </section>
    `;
  }

  showBookmarks(stories) {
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
            <button class="delete-bookmark-btn" aria-label="Hapus bookmark">Hapus</button>
          </li>
        `;
      })
      .join("");
  }

  bindStoryClick(handler) {
    const container = document.getElementById("stories-container");

    container.addEventListener("click", (e) => {
      const card = e.target.closest(".story-card");
      if (card && !e.target.classList.contains("delete-bookmark-btn")) {
        const id = card.dataset.id;
        if (document.startViewTransition) {
          document.startViewTransition(() => handler(id));
        } else {
          handler(id);
        }
      }
    });

    container.querySelectorAll(".story-card").forEach((card) => {
      card.addEventListener("keydown", (e) => {
        if (
          (e.key === "Enter" || e.key === " ") &&
          !e.target.classList.contains("delete-bookmark-btn")
        ) {
          card.click();
          e.preventDefault();
        }
      });
    });
  }

  bindDeleteBookmark(handler) {
    const container = document.getElementById("stories-container");
    container.addEventListener("click", (e) => {
      if (e.target.classList.contains("delete-bookmark-btn")) {
        const card = e.target.closest(".story-card");
        const id = card.dataset.id;
        handler(id);
      }
    });
  }
}
