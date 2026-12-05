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

/* ANIMATION SETTINGS */

const reducedMotionQuery = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

const mobileAnimationQuery = window.matchMedia(
  "(max-width: 980px), (hover: none)"
);

const activeMobileAnimations = new WeakMap();

/* SECTION SCROLL ANIMATION */

if (
  "IntersectionObserver" in window &&
  !reducedMotionQuery.matches
) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("section-reveal");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.1,
    }
  );

  document
    .querySelectorAll(".about, .skills, .portfolio, .contact")
    .forEach((section) => {
      revealObserver.observe(section);
    });
}

/* MOBILE ANIMATION HELPER */

const playMobileAnimation = (
  element,
  keyframes,
  duration
) => {
  if (
    reducedMotionQuery.matches ||
    !mobileAnimationQuery.matches ||
    typeof element.animate !== "function"
  ) {
    return;
  }

  const previousAnimation =
    activeMobileAnimations.get(element);

  if (previousAnimation) {
    previousAnimation.cancel();
  }

  const animation = element.animate(keyframes, {
    duration,
    easing: "ease-in-out",
    fill: "none",
  });

  activeMobileAnimations.set(element, animation);
};

/* ABOUT ME AND PORTFOLIO ANIMATION */

const animateSectionTitle = (element) => {
  playMobileAnimation(
    element,
    [
      {
        color: "#101010",
        offset: 0,
      },
      {
        color: "#00BC8F",
        offset: 0.25,
      },
      {
        color: "#00BC8F",
        offset: 0.75,
      },
      {
        color: "#101010",
        offset: 1,
      },
    ],
    1100
  );
};

/* MY SKILLS SVG ANIMATION */

const animateSkillsTitle = (element) => {
  playMobileAnimation(
    element,
    [
      {
        filter: "none",
        offset: 0,
      },
      {
        filter:
          "brightness(0) saturate(100%) invert(57%) sepia(95%) saturate(1470%) hue-rotate(122deg) brightness(91%) contrast(101%)",
        offset: 0.25,
      },
      {
        filter:
          "brightness(0) saturate(100%) invert(57%) sepia(95%) saturate(1470%) hue-rotate(122deg) brightness(91%) contrast(101%)",
        offset: 0.75,
      },
      {
        filter: "none",
        offset: 1,
      },
    ],
    1100
  );
};

/* LANGUAGE SWITCH ANIMATION */

const animateLanguageButton = (element) => {
  playMobileAnimation(
    element,
    [
      {
        transform: "scale(1)",
        offset: 0,
      },
      {
        transform: "scale(0.92)",
        offset: 0.2,
      },
      {
        transform: "scale(1.12)",
        offset: 0.5,
      },
      {
        transform: "scale(1)",
        offset: 1,
      },
    ],
    500
  );
};

/* MOBILE TOUCH EVENTS */

const handleMobileAnimation = (event) => {
  if (
    !mobileAnimationQuery.matches ||
    reducedMotionQuery.matches
  ) {
    return;
  }

  if (!(event.target instanceof Element)) {
    return;
  }

  const title = event.target.closest(
    ".about .section-title-link, " +
    ".portfolio .section-title-link"
  );

  if (title) {
    animateSectionTitle(title);
    return;
  }

  const skillsTitle = event.target.closest(
    ".skills-title"
  );

  if (skillsTitle) {
    animateSkillsTitle(skillsTitle);
    return;
  }

  const languageButton = event.target.closest(
    ".lang-btn"
  );

  if (languageButton) {
    animateLanguageButton(languageButton);
  }
};

document.addEventListener(
  "pointerdown",
  handleMobileAnimation,
  true
);