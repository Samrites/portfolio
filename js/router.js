const ROUTER_PREFIX = "#/";
const ROUTE_HOME = "/";
const ROUTE_IMPRINT = "/impressum";
const ROUTE_PRIVACY = "/datenschutz";

const homeMainView = document.getElementById("home-main");
const legalMainView = document.getElementById("legal-main-view");
const legalJumpWrap = document.getElementById("legal-jump-wrap");
const legalFooter = document.getElementById("legal-footer");

const legalScreenElements = Array.from(
  document.querySelectorAll("[data-legal-screen]")
);

/* ROUTE PATH */

const getRouterPath = () => {
  const hash = window.location.hash || "";

  if (!hash.startsWith(ROUTER_PREFIX)) {
    return null;
  }

  const rawPath = hash.slice(1).replace(/\/+$/, "");

  return rawPath || ROUTE_HOME;
};

/* LEGAL SCREEN */

const getLegalScreenFromPath = (path) => {
  if (path === ROUTE_IMPRINT) {
    return "impressum";
  }

  if (path === ROUTE_PRIVACY) {
    return "datenschutz";
  }

  return null;
};

/* ELEMENT VISIBILITY */

const setElementVisible = (element, isVisible) => {
  if (!element) {
    return;
  }

  element.hidden = !isVisible;
  element.setAttribute("aria-hidden", String(!isVisible));
};

const setLegalScreenVisibility = (activeScreen) => {
  legalScreenElements.forEach((element) => {
    const isVisible =
      Boolean(activeScreen) &&
      element.dataset.legalScreen === activeScreen;

    setElementVisible(element, isVisible);
  });
};

/* PAGE TITLE */

const getRouteTitleKey = (legalScreen) => {
  if (legalScreen === "impressum") {
    return "page_title_imprint";
  }

  if (legalScreen === "datenschutz") {
    return "page_title_privacy";
  }

  return "page_title_index";
};

const getTranslatedTitle = (titleKey) => {
  return typeof window.t === "function"
    ? window.t(titleKey)
    : document.title;
};

const updateDocumentTitle = (legalScreen) => {
  document.title = getTranslatedTitle(
    getRouteTitleKey(legalScreen)
  );
};

/* CLOSE MENU */

const closeMenuState = () => {
  document.body.classList.remove("menu-open");

  const menuButton = document.querySelector(".menu-btn");
  const siteMenu = document.getElementById("site-menu");

  if (menuButton) {
    menuButton.setAttribute("aria-expanded", "false");
  }

  if (siteMenu) {
    siteMenu.setAttribute("aria-hidden", "true");
  }
};

/* HOME VIEW */

const showHomeView = () => {
  document.body.classList.remove("legal-page");

  setElementVisible(homeMainView, true);
  setElementVisible(legalMainView, false);
  setElementVisible(legalJumpWrap, false);
  setElementVisible(legalFooter, false);

  setLegalScreenVisibility(null);
};

/* LEGAL VIEW */

const showLegalView = (legalScreen) => {
  document.body.classList.add("legal-page");

  setElementVisible(homeMainView, false);
  setElementVisible(legalMainView, true);
  setElementVisible(legalJumpWrap, true);
  setElementVisible(legalFooter, true);

  setLegalScreenVisibility(legalScreen);
};

/* SCROLL TO TOP */

const scrollToPageTop = () => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant"
  });
};

/* SCROLL TO SECTION */

const scrollToHashAnchor = () => {
  const hash = window.location.hash || "";

  if (
    !hash.startsWith("#") ||
    hash.startsWith(ROUTER_PREFIX) ||
    hash.length < 2
  ) {
    return;
  }

  let targetId;

  try {
    targetId = decodeURIComponent(hash.slice(1));
  } catch {
    return;
  }

  const target = document.getElementById(targetId);

  if (!target) {
    return;
  }

  requestAnimationFrame(() => {
    target.scrollIntoView({
      block: "start"
    });
  });
};

/* ROUTE SYNCHRONIZATION */

const syncRoute = () => {
  const path = getRouterPath();
  const legalScreen = getLegalScreenFromPath(path);

  closeMenuState();

  if (legalScreen) {
    showLegalView(legalScreen);
    updateDocumentTitle(legalScreen);
    scrollToPageTop();

    return;
  }

  showHomeView();
  updateDocumentTitle(null);

  if (path === ROUTE_HOME) {
    scrollToPageTop();

    return;
  }

  scrollToHashAnchor();
};

/* LANGUAGE CHANGE WITHOUT SCROLLING */

const syncRouteLanguage = () => {
  const path = getRouterPath();
  const legalScreen = getLegalScreenFromPath(path);

  updateDocumentTitle(legalScreen);
};

/* INITIALIZATION */

const initRouter = () => {
  if (
    !homeMainView ||
    !legalMainView ||
    !legalJumpWrap ||
    !legalFooter ||
    !legalScreenElements.length
  ) {
    return;
  }

  if (document.body.dataset.routerBound === "true") {
    return;
  }

  document.body.dataset.routerBound = "true";

  window.addEventListener("hashchange", syncRoute);

  document.addEventListener(
    "portfolio:language-changed",
    syncRouteLanguage
  );

  syncRoute();
};

window.initRouter = initRouter;