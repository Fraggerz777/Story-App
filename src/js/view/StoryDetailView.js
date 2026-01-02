export default class StoryDetailView {
  render(container) {
    container.innerHTML = `
      <section class="story-detail">
        <button id="back-btn">← Back</button>
        <div id="story-detail-container"></div>
      </section>
    `;
  }

  showStoryDetail(story) {
    const container = document.getElementById("story-detail-container");

    const date = story.createdAt ? new Date(story.createdAt) : null;
    const formattedDate = date
      ? date.toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "-";

    container.innerHTML = `
    <article class="story-detail-card">
      <img src="${story.photoUrl}" alt="Foto story ${story.name}" />
      <h2>${story.name}</h2>
      <p class="story-date">Dibuat pada: ${formattedDate}</p>
      <p>${story.description}</p>
    </article>
  `;
  }

  bindBackClick(handler) {
    const backBtn = document.getElementById("back-btn");
    backBtn.setAttribute("type", "button");
    backBtn.setAttribute("aria-label", "Kembali ke daftar story");

    backBtn.addEventListener("click", () => {
      if (document.startViewTransition) {
        document.startViewTransition(() => handler());
      } else {
        handler();
      }
    });
  }
}
