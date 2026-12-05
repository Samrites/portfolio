const menuButton = document.querySelector(".menu-btn");
const siteMenu = document.getElementById("site-menu");

const MENU_ANIMATION_DURATION = 250;

let menuAnimationTimer = null;

const isMenuReady = () => Boolean(menuButton && siteMenu);

const isMenuOpen = () =>
  document.body.classList.contains("menu-open");

const clearMenuAnimation = () => {
  if (menuAnimationTimer !== null) {
    window.clearTimeout(menuAnimationTimer);
    menuAnimationTimer = null;
  }

  siteMenu?.querySelectorAll(".is-animating").forEach((link) => {
    link.classList.remove("is-animating");
  });
};

const closeMenu = () => setMenuOpen(false);

const setMenuOpen = (isOpen) => {
  if (!isMenuReady()) {
    return;
  }

  clearMenuAnimation();

  document.body.classList.toggle("menu-open", isOpen);

  menuButton.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  siteMenu.setAttribute(
    "aria-hidden",
    String(!isOpen)
  );
};

/* MENU LINK ANIMATION */

const handleMenuLinkClick = (event) => {
  const link = event.currentTarget;

  const isMobile = window.matchMedia(
    "(max-width: 980px), (hover: none)"
  ).matches;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const href = link.getAttribute("href");

  if (
    !isMobile ||
    reducedMotion ||
    !link.classList.contains("site-menu-link") ||
    !href ||
    !href.startsWith("#")
  ) {
    closeMenu();
    return;
  }

  event.preventDefault();

  clearMenuAnimation();

  link.classList.add("is-animating");

  menuAnimationTimer = window.setTimeout(() => {
    menuAnimationTimer = null;

    closeMenu();

    if (window.location.hash === href) {
      const target = document.getElementById(
        href.substring(1)
      );

      target?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      window.location.hash = href;
    }
  }, MENU_ANIMATION_DURATION);
};

/* MENU LINK HANDLERS */

const bindMenuLinkHandlers = () => {
  siteMenu
    .querySelectorAll(".site-menu-link, .site-menu-contact-title")
    .forEach((link) => {
      link.addEventListener("click", handleMenuLinkClick);
    });
};

/* CLOSE MENU ON OVERLAY CLICK */

const handleMenuOverlayClick = (event) => {
  if (event.target === siteMenu) {
    closeMenu();
  }
};

/* CLOSE MENU WITH ESCAPE */

const handleMenuEscape = (event) => {
  if (event.key === "Escape" && isMenuOpen()) {
    closeMenu();
    menuButton.focus();
  }
};

/* INITIALIZE MENU */

const initMenu = () => {
  if (!isMenuReady() || menuButton.dataset.menuBound === "true") {
    return;
  }

  menuButton.dataset.menuBound = "true";

  menuButton.addEventListener("click", () => {
    setMenuOpen(!isMenuOpen());
  });

  bindMenuLinkHandlers();

  siteMenu.addEventListener(
    "click",
    handleMenuOverlayClick
  );

  document.addEventListener(
    "keydown",
    handleMenuEscape
  );
};

window.initMenu = initMenu;