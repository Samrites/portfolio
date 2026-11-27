const runInitializer = (name) => {
  const initializer = window[name];
  if (typeof initializer === "function") {
    initializer();
  }
};

[
  "initLanguageSwitcher",
  "initRouter",
  "initMenu",
  "initContactForm",
  "initSkillSvgInlining",
  "initSectionArrows",
  "initToTopButton",
  "initPortfolio",
].forEach(runInitializer);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("section-reveal");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".about, .skills, .portfolio, .contact").forEach((section) => revealObserver.observe(section));
}
