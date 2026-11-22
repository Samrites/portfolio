const mobileProjectsQuery = window.matchMedia("(max-width: 680px)");
const tabletProjectsQuery = window.matchMedia("(min-width: 681px) and (max-width: 980px)");

let portfolioScrollObserver = null;

// ======================================================
// LIVE-TEST-LINKS
// ======================================================

const projectLiveLinks = {
  join: "https://samrawit-tesfay.developerakademie.net/join/index.html",

  elPolloLoco:
    "https://samrawit-tesfay.developerakademie.net/El-Pollo-Loco/index.html",

  pollApp:
    "https://samrawit-tesfay.developerakademie.net/angular-projects/PollApp/",

  codeACuisine:
    "https://samrawit-tesfay.developerakademie.net/angular-projects/browser/#/",

  memory:
    "https://samrawit-tesfay.developerakademie.net/dist/index.html#game",

  pokedex:
    "https://samrawit-tesfay.developerakademie.net/angular-projects/Pokedex/index.html",
};

// ======================================================
// PROJEKT-LINKS AKTUALISIEREN
// ======================================================

const normalizeProjectText = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

const getProjectLiveUrl = (projectText) => {
  const name = normalizeProjectText(projectText);

  if (name.includes("join")) {
    return projectLiveLinks.join;
  }

  if (name.includes("elpolloloco")) {
    return projectLiveLinks.elPolloLoco;
  }

  if (name.includes("pollapp")) {
    return projectLiveLinks.pollApp;
  }

  if (name.includes("codeacuisine")) {
    return projectLiveLinks.codeACuisine;
  }

  if (name.includes("memory")) {
    return projectLiveLinks.memory;
  }

  if (name.includes("pokedex")) {
    return projectLiveLinks.pokedex;
  }

  return null;
};

const updateProjectLiveLinks = () => {
  const rows = document.querySelectorAll(".project-row");

  rows.forEach((row) => {
    const liveUrl = getProjectLiveUrl(row.textContent);

    if (!liveUrl) {
      return;
    }

    const links = row.querySelectorAll("a");

    links.forEach((link) => {
      const linkText = normalizeProjectText(link.textContent);

      if (
        linkText.includes("livetest") ||
        linkText.includes("live") ||
        linkText.includes("demotesten")
      ) {
        link.href = liveUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
    });
  });
};

// ======================================================
// PORTFOLIO-PROJEKTKARTEN
// ======================================================

const getPortfolioRows = () =>
  Array.from(document.querySelectorAll(".project-row"));

const getRowTrigger = (row) =>
  row.querySelector(".project-card-image");

const getPortfolioTargets = (rows) =>
  rows.map(getRowTrigger).filter(Boolean);

const syncPortfolioRowExpandedState = (rows) => {
  rows.forEach((row) => {
    const trigger = getRowTrigger(row);

    if (trigger) {
      trigger.setAttribute(
        "aria-expanded",
        String(row.classList.contains("is-open"))
      );
    }
  });
};

const setOpenPortfolioRow = (rows, rowToOpen) => {
  rows.forEach((row) => {
    row.classList.toggle("is-open", row === rowToOpen);
  });

  syncPortfolioRowExpandedState(rows);
};

const prepareRowTrigger = (trigger) => {
  trigger.dataset.toggleBound = "true";
  trigger.setAttribute("role", "button");
  trigger.setAttribute("tabindex", "0");
  trigger.setAttribute("aria-expanded", "false");
};

const handleTriggerKeydown = (event, onActivate) => {
  if (event.key !== "Enter" && event.key !== " ") {
    return;
  }

  event.preventDefault();
  onActivate();
};

const createRowToggleHandler = (row, rows) => () => {
  if (!tabletProjectsQuery.matches) {
    return;
  }

  const shouldOpen = !row.classList.contains("is-open");

  setOpenPortfolioRow(rows, shouldOpen ? row : null);
};

const bindPortfolioRowTrigger = (row, rows) => {
  const trigger = getRowTrigger(row);

  if (!trigger || trigger.dataset.toggleBound === "true") {
    return;
  }

  const toggleRow = createRowToggleHandler(row, rows);

  prepareRowTrigger(trigger);

  trigger.addEventListener("click", toggleRow);

  trigger.addEventListener("keydown", (event) =>
    handleTriggerKeydown(event, toggleRow)
  );
};

const bindPortfolioRowTriggers = (rows) => {
  rows.forEach((row) => {
    bindPortfolioRowTrigger(row, rows);
  });
};

// ======================================================
// SCROLL-ANIMATIONEN
// ======================================================

const clearPortfolioObserver = () => {
  if (!portfolioScrollObserver) {
    return;
  }

  portfolioScrollObserver.disconnect();
  portfolioScrollObserver = null;
};

const resetPortfolioRows = (rows) => {
  rows.forEach((row) => {
    row.classList.remove("is-inview", "is-open");
  });

  syncPortfolioRowExpandedState(rows);
};

const revealAllPortfolioRows = (rows) => {
  rows.forEach((row) => {
    row.classList.add("is-inview");
  });
};

const handlePortfolioEntries = (entries) => {
  entries.forEach((entry) => {
    const row = entry.target.closest(".project-row");

    if (!row) {
      return;
    }

    row.classList.toggle(
      "is-inview",
      entry.isIntersecting
    );
  });
};

const createPortfolioObserver = () =>
  new IntersectionObserver(handlePortfolioEntries, {
    threshold: 0.28,
    rootMargin: "0px 0px -8% 0px",
  });

const setupPortfolioScrollReveal = (rows, targets) => {
  clearPortfolioObserver();
  resetPortfolioRows(rows);

  if (!mobileProjectsQuery.matches) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    revealAllPortfolioRows(rows);
    return;
  }

  portfolioScrollObserver = createPortfolioObserver();

  targets.forEach((target) =>
    portfolioScrollObserver.observe(target)
  );
};

const bindMediaQueryChange = (query, handler) => {
  if (typeof query.addEventListener === "function") {
    query.addEventListener("change", handler);
    return;
  }

  if (typeof query.addListener === "function") {
    query.addListener(handler);
  }
};

// ======================================================
// PORTFOLIO INITIALISIEREN
// ======================================================

const initPortfolio = () => {
  const rows = getPortfolioRows();

  if (!rows.length) {
    return;
  }

  // Live-Test-Links aktualisieren
  updateProjectLiveLinks();

  const targets = getPortfolioTargets(rows);

  const refreshPortfolioState = () =>
    setupPortfolioScrollReveal(rows, targets);

  bindPortfolioRowTriggers(rows);

  refreshPortfolioState();

  bindMediaQueryChange(
    mobileProjectsQuery,
    refreshPortfolioState
  );

  bindMediaQueryChange(
    tabletProjectsQuery,
    refreshPortfolioState
  );
};

window.initPortfolio = initPortfolio;