/* ==========================================
   LANGUAGE SWITCHER
   Portfolio – Samrawit Tesfay
========================================== */

const langButtons = document.querySelectorAll(".lang-btn");

const translations = {
  de: {
    page_title_index: "Portfolio | Frontend Developer",
    page_title_imprint: "Impressum | Portfolio",
    page_title_privacy: "Datenschutz | Portfolio",

    aria_menu: "Menü",
    menu_nav_aria: "Hauptnavigation",
    menu_skills: "Meine Skills",
    aria_scroll_about: "Zu Über mich springen",
    aria_about_photo: "Profilfoto von Samrawit Tesfay",
    profile_placeholder: "Profilfoto folgt",

    about_title: "Über mich",

    about_text:
      "Ich entwickle Frontends, die nicht nur gut aussehen, sondern messbar funktionieren: klare Nutzerführung, saubere Komponenten und stabile Performance. Ich arbeite strukturiert, denke produktorientiert und bringe Aufgaben verlässlich vom Konzept bis zum Release. Mein Ziel ist es, Teams mit hoher Umsetzungsqualität und klarer Kommunikation zu unterstützen.",

    based_in: "Wohnort: St. Gallen, Schweiz",
    remote_preferred: "Remote bevorzugt",
    lets_talk: "Let's talk",

    skills_prompt_start: "Dir fehlt noch der passende Skill?",
    skills_contact_link: "Contact me",
    skills_prompt_end: "Ich lerne ihn schnell.",
    skills_contact_aria: "Zum Kontaktbereich springen",

    portfolio_title: "Portfolio",

    portfolio_lead:
      "Eine Auswahl meiner Projekte mit Fokus auf Frontend-Umsetzung und UX.",

    project_1: "Projekt 01 Screenshot",
    project_2: "Projekt 02 Screenshot",
    project_3: "Projekt 03 Screenshot",
    project_4: "Projekt 04 Screenshot",
    project_5: "Projekt 05 Screenshot",
    project_6: "Projekt 06 Screenshot",

    project_join_desc:
      "Task-Manager nach dem Kanban-Prinzip. Aufgaben per Drag-and-drop organisieren, Nutzer zuweisen und Kategorien strukturieren.",

    project_el_pollo_desc:
      "2D Jump-and-Run in Vanilla JavaScript mit Charakteranimationen, Bossfight-Logik und Soundeffekten.",

    project_pokedex_desc:
      "Pokedex mit externer API: Pokemon laden, filtern und Detailansichten in einer klaren UI anzeigen.",

    project_poll_app_desc:
      "Interaktive Umfrage-App auf Basis von Angular mit klarer Nutzerführung und integrierter Supabase-Anbindung.",

    project_memory_desc:
      "Interaktives Memory-Spiel auf Basis von Angular mit klarer Nutzerführung.",

    project_code_a_cuisine_desc:
      "KI-gestützter Rezeptgenerator auf Basis von Angular mit integrierten n8n-Workflows und Firebase-Anbindung.",

    project_link_github_label: "GitHub",
    project_link_live_label: "Live-Test",

    project_join_github_aria:
      "Join Repository auf GitHub",

    project_el_pollo_github_aria:
      "El Pollo Loco Repository auf GitHub",

    project_pokedex_github_aria:
      "Pokedex Repository auf GitHub",

    project_poll_app_github_aria:
      "Poll App Repository auf GitHub",

    project_memory_github_aria:
      "Memory Repository auf GitHub",

    project_code_a_cuisine_github_aria:
      "Code à Cuisine Repository auf GitHub",

    project_join_live_aria:
      "Join Live Test öffnen",

    project_el_pollo_live_aria:
      "El Pollo Loco Live Test öffnen",

    project_pokedex_live_aria:
      "Pokedex Live Test öffnen",

    project_poll_app_live_aria:
      "Poll App Live Test öffnen",

    project_memory_live_aria:
      "Memory Live Test öffnen",

    project_code_a_cuisine_live_aria:
      "Code à Cuisine Live Test öffnen",

    references_title: "Referenzen",

    references_lead:
      "Ich arbeite eigenständig und gleichzeitig teamorientiert. Kurzes Feedback aus Projekten:",

    quote_1:
      "\"Zuverlässig, stark in der Umsetzung und mit gutem Blick für Details. Die Kommunikation war jederzeit klar.\"",

    quote_2:
      "\"Sehr strukturierte Arbeitsweise. Probleme wurden früh erkannt und sauber gelöst, ohne den Zeitplan zu riskieren.\"",

    quote_3:
      "\"Hat Verantwortung übernommen und Features von Idee bis Deployment solide begleitet.\"",

    contact_title: "Say Hi!",

    contact_lead:
      "Du suchst Unterstützung für ein Frontend-Projekt? Schreib mir.",

    label_name: "Dein Name",
    label_email: "Deine E-Mail",
    label_message: "Deine Nachricht",

    privacy_text:
      "Ich habe die Datenschutzerklärung gelesen und stimme zu.",

    privacy_text_html:
      'Ich habe die <a class="privacy-link" href="#/datenschutz">Datenschutzerklärung</a> gelesen und stimme zu.',

    send_message: "Nachricht senden",

    error_name:
      "Bitte gib einen gültigen Namen ein.",

    error_email:
      "Bitte gib eine gültige E-Mail-Adresse ein.",

    error_message:
      "Deine Nachricht sollte mindestens 10 Zeichen haben.",

    error_privacy:
      "Bitte akzeptiere die Datenschutzerklärung.",

    status_fix_fields:
      "Bitte korrigiere die markierten Felder.",

    status_sending:
      "Nachricht wird gesendet...",

    status_success:
      "Danke. Deine Nachricht wurde erfolgreich versendet.",

    status_failed:
      "Senden fehlgeschlagen. Bitte später erneut versuchen.",

    aria_social_github: "GitHub",
    aria_social_email: "E-Mail",
    aria_social_linkedin: "LinkedIn",

    aria_back_to_home:
      "Zur Hauptseite zum Hero",

    legal_imprint: "Impressum",
    legal_privacy: "Datenschutz",
    legal_notice_label: "Impressum",
    legal_privacy_label: "Datenschutz",
    legal_home: "Home",

    imprint_h1: "Impressum",
    imprint_h1_html: "Impressum",

    imprint_section_1_title:
      "Angaben zur Anbieterin",

    imprint_section_1_body_html:
      "Samrawit Tesfay<br />Stückelbergstrasse 7<br />9000 St. Gallen<br />Schweiz",

    imprint_section_2_title: "Kontakt",

    imprint_section_2_body_html:
      "Telefon: +41 76 451 67 24<br />E-Mail: samrites2008@yahoo.com",

    imprint_section_3_title:
      "Verantwortlich für den Inhalt",

    imprint_section_3_body_html:
      "Samrawit Tesfay<br />Stückelbergstrasse 7<br />9000 St. Gallen",

    imprint_section_4_title:
      "Haftungshinweis",

    imprint_section_4_body:
      "Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links. Für den Inhalt der verlinkten Seiten sind ausschliesslich deren Betreiber verantwortlich.",

    privacy_h1: "Datenschutzerklärung",

    privacy_h1_html:
      "Datenschutz-<br />erklärung",

    privacy_section_1_title:
      "1. Allgemeine Hinweise",

    privacy_section_1_body:
      "Der Schutz deiner persönlichen Daten ist wichtig. Diese Webseite verarbeitet nur die Daten, die für den Betrieb und die Kontaktaufnahme erforderlich sind.",

    privacy_section_2_title:
      "2. Verantwortliche Stelle",

    privacy_section_2_body_html:
      "Samrawit Tesfay<br />Stückelbergstrasse 7<br />9000 St. Gallen<br />E-Mail: samrites2008@yahoo.com",

    privacy_section_3_title:
      "3. Verarbeitung im Kontaktformular",

    privacy_section_3_body:
      "Wenn du das Kontaktformular nutzt, werden Name, E-Mail-Adresse und Nachricht verarbeitet, um deine Anfrage zu beantworten. Die Verarbeitung erfolgt auf Grundlage deiner Einwilligung.",

    privacy_section_4_title:
      "4. Speicherdauer",

    privacy_section_4_body:
      "Daten aus Kontaktanfragen werden nur so lange gespeichert, wie es für die Bearbeitung der Anfrage erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen.",

    privacy_section_5_title:
      "5. Deine Rechte",

    privacy_section_5_body:
      "Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch gegen die Verarbeitung deiner Daten."
  },

  /* ==========================================
     ENGLISH TRANSLATIONS
  ========================================== */

  en: {
    page_title_index: "Portfolio | Frontend Developer",
    page_title_imprint: "Legal Notice | Portfolio",
    page_title_privacy: "Privacy Policy | Portfolio",

    aria_menu: "Menu",
    menu_nav_aria: "Main navigation",
    menu_skills: "My skills",
    aria_scroll_about: "Jump to about section",
    aria_about_photo: "Profile photo of Samrawit Tesfay",
    profile_placeholder: "Profile photo coming soon",

    about_title: "About me",

    about_text:
      "I build frontends that not only look good but also deliver measurable results: clear user flows, clean components, and reliable performance. I work in a structured way, think product-first, and ship from concept to release with ownership. My goal is to support teams with high execution quality and clear communication.",

    based_in: "Based in St. Gallen, Switzerland",
    remote_preferred: "Remote preferred",
    lets_talk: "Let's talk",

    skills_prompt_start: "Don't see the skill you need?",
    skills_contact_link: "Contact me",
    skills_prompt_end: "I'm always ready to learn!",
    skills_contact_aria: "Jump to contact section",

    portfolio_title: "Portfolio",

    portfolio_lead:
      "A selection of projects focused on frontend implementation and UX.",

    project_1: "Project 01 Screenshot",
    project_2: "Project 02 Screenshot",
    project_3: "Project 03 Screenshot",
    project_4: "Project 04 Screenshot",
    project_5: "Project 05 Screenshot",
    project_6: "Project 06 Screenshot",

    project_join_desc:
      "Task manager inspired by the Kanban system. Organize tasks with drag and drop, assign users, and structure categories.",

    project_el_pollo_desc:
      "2D jump-and-run game in vanilla JavaScript with character animations, boss-fight logic, and sound effects.",

    project_pokedex_desc:
      "Pokedex powered by an external API: load Pokemon, filter results, and show clean detail views.",

    project_poll_app_desc:
      "Interactive polling app built with Angular, clear user flows, and an integrated Supabase setup.",

    project_memory_desc:
      "Interactive memory game built with Angular and clear user flows.",

    project_code_a_cuisine_desc:
      "AI-powered recipe generator built with Angular, integrated n8n workflows, and Firebase.",

    project_link_github_label: "GitHub",
    project_link_live_label: "Live Demo",

    project_join_github_aria:
      "Join repository on GitHub",

    project_el_pollo_github_aria:
      "El Pollo Loco repository on GitHub",

    project_pokedex_github_aria:
      "Pokedex repository on GitHub",

    project_poll_app_github_aria:
      "Poll App repository on GitHub",

    project_memory_github_aria:
      "Memory repository on GitHub",

    project_code_a_cuisine_github_aria:
      "Code à Cuisine repository on GitHub",

    project_join_live_aria:
      "Open Join live test",

    project_el_pollo_live_aria:
      "Open El Pollo Loco live test",

    project_pokedex_live_aria:
      "Open Pokedex live test",

    project_poll_app_live_aria:
      "Open Poll App live test",

    project_memory_live_aria:
      "Open Memory live test",

    project_code_a_cuisine_live_aria:
      "Open Code à Cuisine live test",

    references_title: "References",

    references_lead:
      "I work independently while staying highly collaborative. A few project references:",

    quote_1:
      "\"Reliable, strong execution, and a sharp eye for detail. Communication was clear throughout.\"",

    quote_2:
      "\"Very structured way of working. Issues were identified early and solved cleanly without risking the timeline.\"",

    quote_3:
      "\"Took ownership and delivered features from idea to deployment in a solid way.\"",

    contact_title: "Say Hi!",

    contact_lead:
      "Looking for frontend support on your project? Let's talk.",

    label_name: "Your name",
    label_email: "Your e-mail",
    label_message: "Your message",

    privacy_text:
      "I have read the privacy policy and agree.",

    privacy_text_html:
      'I have read the <a class="privacy-link" href="#/datenschutz">privacy policy</a> and agree to the processing of my data as outlined.',

    send_message: "Send message",

    error_name:
      "Please enter a valid name.",

    error_email:
      "Please enter a valid e-mail address.",

    error_message:
      "Your message should be at least 10 characters.",

    error_privacy:
      "Please accept the privacy policy.",

    status_fix_fields:
      "Please fix the highlighted fields.",

    status_sending:
      "Sending message...",

    status_success:
      "Thank you. Your message was sent successfully.",

    status_failed:
      "Sending failed. Please try again later.",

    aria_social_github: "GitHub",
    aria_social_email: "Email",
    aria_social_linkedin: "LinkedIn",

    aria_back_to_home:
      "Back to main page hero section",

    legal_imprint: "Legal notice",
    legal_privacy: "Privacy",
    legal_notice_label: "Legal notice",
    legal_privacy_label: "Privacy policy",
    legal_home: "Home",

    imprint_h1: "Legal Notice",
    imprint_h1_html: "Legal<br />Notice",

    imprint_section_1_title:
      "Provider information",

    imprint_section_1_body_html:
      "Samrawit Tesfay<br />Stückelbergstrasse 7<br />9000 St. Gallen<br />Switzerland",

    imprint_section_2_title: "Contact",

    imprint_section_2_body_html:
      "Phone: +41 76 451 67 24<br />E-mail: samrites2008@yahoo.com",

    imprint_section_3_title:
      "Responsible for content",

    imprint_section_3_body_html:
      "Samrawit Tesfay<br />Stückelbergstrasse 7<br />9000 St. Gallen",

    imprint_section_4_title:
      "Liability notice",

    imprint_section_4_body:
      "Despite careful content control, we assume no liability for the content of external links. The operators of linked pages are solely responsible for their content.",

    privacy_h1: "Privacy Policy",
    privacy_h1_html: "Privacy<br />Policy",

    privacy_section_1_title:
      "1. General information",

    privacy_section_1_body:
      "Protecting your personal data is important. This website only processes data required for operation and contact requests.",

    privacy_section_2_title:
      "2. Responsible entity",

    privacy_section_2_body_html:
      "Samrawit Tesfay<br />Stückelbergstrasse 7<br />9000 St. Gallen<br />E-mail: samrites2008@yahoo.com",

    privacy_section_3_title:
      "3. Processing in the contact form",

    privacy_section_3_body:
      "When you use the contact form, your name, e-mail address, and message are processed to reply to your request. Processing is based on your consent.",

    privacy_section_4_title:
      "4. Storage period",

    privacy_section_4_body:
      "Data from contact requests is stored only as long as necessary to process your request or to comply with legal retention obligations.",

    privacy_section_5_title:
      "5. Your rights",

    privacy_section_5_body:
      "You have the right to access, rectify, erase, restrict processing, data portability, and object to the processing of your data."
  }
};

/* ==========================================
   LANGUAGE FUNCTIONS
========================================== */

const getLanguage = () => {
  return localStorage.getItem("portfolio_lang") || "de";
};

const t = (key) => {
  const language = getLanguage();

  return (
    (translations[language] && translations[language][key]) ||
    key
  );
};

const getSafeLanguage = (lang) => {
  return translations[lang] ? lang : "de";
};

const getTranslation = (safeLang, key) => {
  return key && translations[safeLang][key]
    ? translations[safeLang][key]
    : "";
};

/* ==========================================
   APPLY TEXT TRANSLATIONS
========================================== */

const applyPlainTextTranslations = (safeLang) => {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    const text = getTranslation(safeLang, key);

    if (text) {
      element.textContent = text;
    }
  });
};

/* ==========================================
   APPLY HTML TRANSLATIONS
========================================== */

const applyHtmlTranslations = (safeLang) => {
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.getAttribute("data-i18n-html");
    const html = getTranslation(safeLang, key);

    if (html) {
      element.innerHTML = html;
    }
  });
};

/* ==========================================
   APPLY ARIA TRANSLATIONS
========================================== */

const applyAriaTranslations = (safeLang) => {
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.getAttribute("data-i18n-aria");
    const label = getTranslation(safeLang, key);

    if (label) {
      element.setAttribute("aria-label", label);
    }
  });
};

/* ==========================================
   LANGUAGE BUTTON STATE
========================================== */

const applyLanguageButtonState = (safeLang) => {
  langButtons.forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.lang === safeLang
    );
  });
};

/* ==========================================
   SAVE LANGUAGE
========================================== */

const persistLanguage = (safeLang) => {
  localStorage.setItem("portfolio_lang", safeLang);
  document.documentElement.lang = safeLang;
};

/* ==========================================
   APPLY LANGUAGE
========================================== */

const applyLanguage = (lang) => {
  const safeLang = getSafeLanguage(lang);

  persistLanguage(safeLang);

  applyPlainTextTranslations(safeLang);
  applyHtmlTranslations(safeLang);
  applyAriaTranslations(safeLang);
  applyLanguageButtonState(safeLang);

  document.dispatchEvent(
    new CustomEvent("portfolio:language-changed", {
      detail: {
        language: safeLang
      }
    })
  );
};

/* ==========================================
   INITIALIZE LANGUAGE SWITCHER
========================================== */

let isLanguageSwitcherInitialized = false;

const bindLanguageButtons = () => {
  langButtons.forEach((button) => {
    button.addEventListener("click", () => {
      applyLanguage(button.dataset.lang || "de");
    });
  });
};

const initLanguageSwitcher = () => {
  if (
    isLanguageSwitcherInitialized ||
    !langButtons.length
  ) {
    return;
  }

  isLanguageSwitcherInitialized = true;

  bindLanguageButtons();
  applyLanguage(getLanguage());
};

/* ==========================================
   GLOBAL FUNCTIONS
========================================== */

window.t = t;
window.getLanguage = getLanguage;
window.applyLanguage = applyLanguage;
window.initLanguageSwitcher = initLanguageSwitcher;

/* ==========================================
   DOM READY
========================================== */

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initLanguageSwitcher,
    { once: true }
  );
} else {
  initLanguageSwitcher();
}