import { getAllBookmarks, deleteBookmark } from "../idb.js";

export default class BookmarkPresenter {
  constructor(view, navigateToDetail) {
    this.view = view;
    this.navigateToDetail = navigateToDetail;
  }

  async init() {
    await this.loadBookmarks();

    this.view.bindStoryClick((id) => {
      this.navigateToDetail(id);
    });

    this.view.bindDeleteBookmark(async (id) => {
      await deleteBookmark(id);
      await this.loadBookmarks();
    });
  }

  async loadBookmarks() {
    const bookmarks = await getAllBookmarks();
    this.view.showBookmarks(bookmarks);
  }
}
