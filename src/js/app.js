import LoginView from "./view/LoginView.js";
import RegisterView from "./view/RegisterView.js";
import AuthModel from "./model/AuthModel.js";
import AuthPresenter from "./presenter/AuthPresenter.js";
import BookmarkPresenter from "./presenter/BookMarkPresenter.js";

import StoryListView from "./view/StoryListView.js";
import StoryDetailView from "./view/StoryDetailView.js";
import NewStoryView from "./view/NewStoryView.js";
import StoryModel from "./model/StoryModel.js";
import StoryListPresenter from "./presenter/StoryListPresenter.js";
import StoryDetailPresenter from "./presenter/StoryDetailPresenter.js";
import NewStoryPresenter from "./presenter/NewStoryPresenter.js";
import BookmarkView from "./view/BookmarkView.js";

const root = document.getElementById("app");

const routes = {
  "": LoginView,
  "#/login": LoginView,
  "#/register": RegisterView,
  "#/stories": StoryListView,
  "#/new": NewStoryView,
  "#/bookmarks": BookmarkView,
};

function render(viewClass, props = {}) {
  root.innerHTML = "";
  const view = new viewClass();

  view.render(root);

  if (
    location.hash !== "#/login" &&
    location.hash !== "#/register" &&
    location.hash !== ""
  ) {
    navbar.style.display = "block";
  } else {
    navbar.style.display = "none";
  }

  const logoutBtn = document.getElementById("nav-logout");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      location.hash = "#/login";
    });
  }

  if (view instanceof LoginView || view instanceof RegisterView) {
    const model = new AuthModel();
    const presenter = new AuthPresenter(view, model);
    view.bindPresenter(presenter);
  }

  if (view instanceof StoryListView) {
    const model = new StoryModel();
    const presenter = new StoryListPresenter(
      view,
      model,
      (id) => (location.hash = `#/detail/${id}`)
    );
    presenter.init();

    view.bindAddStory(() => {
      location.hash = "#/new";
    });
  }

  if (props.storyId && view instanceof StoryDetailView) {
    const model = new StoryModel();
    const presenter = new StoryDetailPresenter(
      view,
      model,
      () => (location.hash = "#/stories"),
      props.storyId
    );
    presenter.init();
  }

  if (view instanceof BookmarkView) {
    const presenter = new BookmarkPresenter(
      view,
      (id) => (location.hash = `#/detail/${id}`)
    );
    presenter.init();
  }

  if (view instanceof NewStoryView) {
    const model = new StoryModel();
    const presenter = new NewStoryPresenter(view, model, () => {
      location.hash = "#/stories";
    });
    presenter.init();
  }
}

function router() {
  const hash = location.hash || "";
  const [path, param] = hash.split("/").slice(1);

  const renderWithTransition = (ViewClass, props = {}) => {
    if (document.startViewTransition) {
      document.startViewTransition(() => render(ViewClass, props));
    } else {
      render(ViewClass, props);
    }
  };

  if (path === "detail" && param) {
    renderWithTransition(StoryDetailView, { storyId: param });
  } else if (hash === "#/stories") {
    renderWithTransition(StoryListView);
  } else if (hash === "#/new") {
    renderWithTransition(NewStoryView);
  } else if (hash === "#/login" || hash === "") {
    renderWithTransition(LoginView);
  } else if (hash === "#/register") {
    renderWithTransition(RegisterView);
  } else if (hash === "#/bookmarks") {
    renderWithTransition(BookmarkView);
  } else {
    renderWithTransition(LoginView);
  }
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);
