const mobileProjectsQuery = window.matchMedia("(max-width: 680px)");
const tabletProjectsQuery = window.matchMedia("(min-width: 681px) and (max-width: 980px)");
let portfolioScrollObserver = null;

const initPortfolio = () => {
  const rows = Array.from(document.querySelectorAll(".project-row"));
  if (!rows.length) return;

  const syncTriggers = () => {
    rows.forEach((row) => {
      const trigger = row.querySelector(".project-card-image");
      if (!trigger) return;
      if (tabletProjectsQuery.matches) {
        trigger.setAttribute("role", "button");
        trigger.setAttribute("tabindex", "0");
        trigger.setAttribute("aria-expanded", String(row.classList.contains("is-open")));
      } else {
        trigger.removeAttribute("role");
        trigger.removeAttribute("aria-expanded");
        if (mobileProjectsQuery.matches) trigger.removeAttribute("tabindex");
        else trigger.setAttribute("tabindex", "0");
      }
    });
  };

  rows.forEach((row) => {
    const trigger = row.querySelector(".project-card-image");
    if (!trigger || trigger.dataset.toggleBound === "true") return;
    trigger.dataset.toggleBound = "true";
    const toggle = () => {
      if (!tabletProjectsQuery.matches) return;
      const open = !row.classList.contains("is-open");
      rows.forEach((item) => item.classList.toggle("is-open", item === row && open));
      syncTriggers();
    };
    trigger.addEventListener("click", toggle);
    trigger.addEventListener("keydown", (event) => {
      if (!tabletProjectsQuery.matches || !["Enter", " "].includes(event.key)) return;
      event.preventDefault();
      toggle();
    });
  });

  const refresh = () => {
    if (portfolioScrollObserver) portfolioScrollObserver.disconnect();
    portfolioScrollObserver = null;
    rows.forEach((row) => {
      row.classList.remove("is-open", "is-inview");
    });
    syncTriggers();
    if (!mobileProjectsQuery.matches) return;
    if (!("IntersectionObserver" in window)) {
      rows.forEach((row) => row.classList.add("is-inview"));
      return;
    }
    portfolioScrollObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.closest(".project-row")?.classList.add("is-inview");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    rows.forEach((row) => {
      const trigger = row.querySelector(".project-card-image");
      if (trigger) portfolioScrollObserver.observe(trigger);
      else row.classList.add("is-inview");
    });
  };

  refresh();
  [mobileProjectsQuery, tabletProjectsQuery].forEach((query) => {
    if (typeof query.addEventListener === "function") query.addEventListener("change", refresh);
    else if (typeof query.addListener === "function") query.addListener(refresh);
  });
};

// Live-Test-Links bleiben unverändert aus index.html.
window.initPortfolio = initPortfolio;
