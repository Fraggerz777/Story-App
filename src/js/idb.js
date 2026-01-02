import { openDB } from "idb";

const DB_NAME = "story-db";
const DB_VERSION = 1;
const BOOKMARK_STORE = "bookmarks";

export const initBookmarkDB = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(BOOKMARK_STORE)) {
        db.createObjectStore(BOOKMARK_STORE, { keyPath: "id" });
      }
    },
  });
};

export const getAllBookmarks = async () => {
  const db = await initBookmarkDB();
  return db.getAll(BOOKMARK_STORE);
};

export const addBookmark = async (story) => {
  const db = await initBookmarkDB();
  return db.put(BOOKMARK_STORE, story);
};

export const deleteBookmark = async (id) => {
  const db = await initBookmarkDB();
  return db.delete(BOOKMARK_STORE, id);
};

export const isBookmarked = async (id) => {
  const db = await initBookmarkDB();
  const item = await db.get(BOOKMARK_STORE, id);
  return !!item;
};
