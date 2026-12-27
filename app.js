(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data || !data.locales) return;

  const SUPPORTED_LANGS = Object.keys(data.locales);
  const LANG_STORAGE_KEY = "lang";
  let currentLang = detectInitialLang();
  let updateThemeButtonLabel = function () {};

  /* ------------------------------------------------------------------------
     Utilitários DOM (construção segura sem innerHTML)
     ------------------------------------------------------------------------ */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([key, value]) => {
        if (value === null || value === undefined || value === false) return;
        if (key === "className") {
          node.className = value;
        } else if (key === "textContent") {
          node.textContent = value;
        } else if (key.startsWith("on") && typeof value === "function") {
          node.addEventListener(key.slice(2).toLowerCase(), value);
        } else {
          node.setAttribute(key, value === true ? "" : String(value));
        }
      });
    }
    if (Array.isArray(children)) {
      children.forEach((child) => {
        if (child === null || child === undefined || child === false) return;
        node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
      });
    }
    return node;
  }

  function svgIcon(iconId) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", `#${iconId}`);
    svg.appendChild(use);
    return svg;
  }

  function isExternalUrl(url) {
    return /^https?:\/\//i.test(url);
  }

  function pickLocalized(value, lang) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value[lang] || value[data.defaultLanguage] || value.pt || "";
    }
    return value || "";
  }

  function getLocale() {
    return data.locales[currentLang] || data.locales[data.defaultLanguage] || data.locales.pt;
  }

  function onMediaChange(mediaQuery, callback) {
    if (!mediaQuery) return;
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", callback);
    } else if (typeof mediaQuery.addListener === "function") {
      mediaQuery.addListener(callback);
    }
  }

  function syncThemeColorMeta(theme) {
    const color = theme === "dark" ? "#121614" : "#F9F8F5";
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.removeAttribute("media");
      meta.setAttribute("content", color);
    });
  }

  /* ------------------------------------------------------------------------
     Detecção e persistência de idioma (PT / EN / ES)
     ------------------------------------------------------------------------ */
  function detectInitialLang() {
    const fallback = SUPPORTED_LANGS.includes(data.defaultLanguage)
      ? data.defaultLanguage
      : SUPPORTED_LANGS[0];

    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      const normalized = param ? param.slice(0, 2).toLowerCase() : "";
      if (normalized && SUPPORTED_LANGS.includes(normalized)) {
        return normalized;
      }
    } catch (e) {}

    // Mantém o idioma padrão para indexação por buscadores
    if (/bot|crawl|spider/i.test(navigator.userAgent)) {
      return fallback;
    }

    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (e) {}

    const browserLangs = (Array.isArray(navigator.languages) && navigator.languages.length)
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || ""];
    const matched = browserLangs
      .map((l) => String(l).slice(0, 2).toLowerCase())
      .find((l) => SUPPORTED_LANGS.includes(l));

    return matched || fallback;
  }

  function setLanguage(lang, persist) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    currentLang = lang;
    if (persist) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch (e) {}
    }
    renderAll();
  }

  function setupLanguageMenu() {
    const menu = document.getElementById("lang-menu");
    if (!menu) return;

    const summary = menu.querySelector("summary");
    const options = menu.querySelectorAll(".lang-option");

    options.forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-lang");
        setLanguage(chosen, true);
        menu.open = false;
        if (summary) summary.focus();
      });
    });

    // Fecha o dropdown ao clicar fora
    document.addEventListener("click", (event) => {
      if (menu.open && !menu.contains(event.target)) {
        menu.open = false;
      }
    });

    // Fecha o dropdown com Esc e devolve o foco ao botão
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        if (summary) summary.focus();
      }
    });
  }

  function updateLanguageMenuUI(locale) {
    const codeEl = document.getElementById("lang-current");
    const srEl = document.getElementById("lang-sr-label");
    if (codeEl) codeEl.textContent = locale.code || currentLang.toUpperCase();
    if (srEl && locale.ui && locale.ui.langAriaLabel) {
      srEl.textContent = ` — ${locale.ui.langAriaLabel}`;
    }

    document.querySelectorAll(".lang-option").forEach((btn) => {
      const isCurrent = btn.getAttribute("data-lang") === currentLang;
      if (isCurrent) {
        btn.setAttribute("aria-current", "true");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
  }

  /* Delegação de eventos para BibTeX (funciona no HTML pré-renderizado e após trocar idioma) */
  function setupPublicationActions() {
    const container = document.getElementById("publications-list");
    if (!container) return;

    container.addEventListener("click", (event) => {
      const toggleBtn = event.target.closest(".pub-bibtex-btn");
      if (toggleBtn) {
        const panelId = toggleBtn.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;
        const isHidden = panel.hasAttribute("hidden");
        if (isHidden) {
          panel.removeAttribute("hidden");
          toggleBtn.setAttribute("aria-expanded", "true");
        } else {
          panel.setAttribute("hidden", "");
          toggleBtn.setAttribute("aria-expanded", "false");
        }
        return;
      }

      const copyBtn = event.target.closest(".bibtex-copy");
      if (copyBtn) {
        const panel = copyBtn.closest(".bibtex-panel");
        const codeEl = panel ? panel.querySelector(".bibtex-code") : null;
        if (!codeEl) return;
        copyToClipboard(codeEl.textContent.trim(), copyBtn, getLocale().ui || {});
      }
    });
  }

  /* ------------------------------------------------------------------------
     Tema claro / escuro com persistência em localStorage
     ------------------------------------------------------------------------ */
  function setupThemeToggle() {
    const button = document.getElementById("theme-toggle");
    if (!button) return;

    const mediaQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

    function getActiveTheme() {
      const explicit = document.documentElement.getAttribute("data-theme");
      if (explicit === "light" || explicit === "dark") return explicit;
      return mediaQuery && mediaQuery.matches ? "dark" : "light";
    }

    updateThemeButtonLabel = function () {
      const ui = (getLocale().ui) || {};
      const current = getActiveTheme();
      const nextLabel = current === "dark"
        ? (ui.themeToLight || "Ativar modo claro")
        : (ui.themeToDark || "Ativar modo escuro");
      button.setAttribute("aria-label", nextLabel);
      button.setAttribute("title", nextLabel);
      button.setAttribute("aria-pressed", String(current === "dark"));
    };

    button.addEventListener("click", () => {
      const next = getActiveTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      syncThemeColorMeta(next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      updateThemeButtonLabel();
    });

    onMediaChange(mediaQuery, () => {
      if (!document.documentElement.getAttribute("data-theme")) {
        updateThemeButtonLabel();
      }
    });

    updateThemeButtonLabel();
  }

  /* ------------------------------------------------------------------------
     Metadados e textos fixos de interface
     ------------------------------------------------------------------------ */
  function renderChrome(locale) {
    const ui = locale.ui || {};
    const meta = locale.meta || {};

    document.documentElement.lang = locale.htmlLang || currentLang;

    if (meta.title) document.title = meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && meta.description) {
      descMeta.setAttribute("content", meta.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && meta.title) ogTitle.setAttribute("content", meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && meta.description) ogDesc.setAttribute("content", meta.description);
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) {
      const ogLocaleMap = { pt: "pt_BR", en: "en_US", es: "es_ES" };
      ogLocale.setAttribute("content", ogLocaleMap[currentLang] || "pt_BR");
    }

    const brand = document.getElementById("header-brand");
    if (brand && data.profile && data.profile.name) {
      brand.textContent = data.profile.name;
    }

    const textMap = {
      "skip-link": ui.skipLink,
      "nav-education": ui.navEducation,
      "nav-publications": ui.navPublications,
      "nav-experience": ui.navExperience,
      "titulo-formacao": ui.sectionEducation,
      "titulo-publicacoes": ui.sectionPublications,
      "titulo-experiencia": ui.sectionExperience
    };

    Object.entries(textMap).forEach(([id, value]) => {
      const node = document.getElementById(id);
      if (node && value) node.textContent = value;
    });

    const nav = document.getElementById("site-nav");
    if (nav && ui.navAriaLabel) nav.setAttribute("aria-label", ui.navAriaLabel);

    const hero = document.getElementById("topo");
    if (hero && ui.heroAriaLabel) hero.setAttribute("aria-label", ui.heroAriaLabel);

    updateLanguageMenuUI(locale);
    updateThemeButtonLabel();
  }

  /* ------------------------------------------------------------------------
     1. Cabeçalho / Bio curta
     ------------------------------------------------------------------------ */
  function renderProfile(locale) {
    const container = document.getElementById("profile-container");
    const shared = data.profile || {};
    const loc = locale.profile || {};
    const ui = locale.ui || {};
    if (!container) return;

    const textBlock = el("div", { className: "hero-text" }, [
      loc.eyebrow ? el("p", { className: "hero-eyebrow", textContent: loc.eyebrow }) : null,
      el("h1", { className: "hero-name", textContent: shared.name || "Anne C. Rocha" }),
      loc.role ? el("p", { className: "hero-role", textContent: loc.role }) : null,
      loc.bio ? el("p", { className: "hero-bio", textContent: loc.bio }) : null
    ]);

    const validLinks = (shared.links || []).filter((item) => item && item.url);
    const linksList = validLinks.length
      ? el(
          "ul",
          {
            className: "quick-links",
            "aria-label": ui.quickLinksAriaLabel || "Links rápidos"
          },
          validLinks.map((item) => {
            const external = isExternalUrl(item.url);
            return el("li", null, [
              el(
                "a",
                {
                  className: "quick-link",
                  href: item.url,
                  target: external ? "_blank" : null,
                  rel: external ? "noopener noreferrer me" : null
                },
                [
                  item.icon ? svgIcon(`icon-${item.icon}`) : null,
                  el("span", { textContent: pickLocalized(item.label, currentLang) })
                ]
              )
            ]);
          })
        )
      : null;

    container.replaceChildren(textBlock);
    if (linksList) container.appendChild(linksList);
  }

  /* ------------------------------------------------------------------------
     2. Formação Acadêmica
     ------------------------------------------------------------------------ */
  function renderEducation(locale) {
    const list = document.getElementById("education-list");
    if (!list || !Array.isArray(locale.education)) return;

    const items = locale.education.map((item) =>
      el("li", { className: "timeline-item" }, [
        el("div", { className: "timeline-period", textContent: item.period }),
        el("div", { className: "timeline-body" }, [
          el("div", { className: "timeline-title-row" }, [
            el("h3", { className: "timeline-title", textContent: item.degree }),
            item.badge ? el("span", { className: "badge", textContent: item.badge }) : null
          ]),
          item.institution ? el("p", { className: "timeline-org", textContent: item.institution }) : null,
          item.detail ? el("p", { className: "timeline-detail", textContent: item.detail }) : null
        ])
      ])
    );

    list.replaceChildren(...items);
  }

  /* ------------------------------------------------------------------------
     3. Publicações (agrupadas por ano, com BibTeX expansível)
     ------------------------------------------------------------------------ */
  function renderPublications(locale) {
    const container = document.getElementById("publications-list");
    if (!container || !Array.isArray(data.publications)) return;

    const ui = locale.ui || {};
    const highlightName = (data.profile && data.profile.highlightAuthor) || "";

    const grouped = new Map();
    data.publications.forEach((pub) => {
      const year = String(pub.year || "—");
      if (!grouped.has(year)) grouped.set(year, []);
      grouped.get(year).push(pub);
    });

    const sortedYears = Array.from(grouped.keys()).sort((a, b) => Number(b) - Number(a));
    let bibtexCounter = 0;

    const yearGroups = sortedYears.map((year) => {
      const pubCards = grouped.get(year).map((pub) => {
        const authorsChildren = [];
        (pub.authors || []).forEach((author, idx) => {
          if (idx > 0) authorsChildren.push(", ");
          if (highlightName && author === highlightName) {
            authorsChildren.push(el("strong", { textContent: author }));
          } else {
            authorsChildren.push(author);
          }
        });

        const hasLinks = Array.isArray(pub.links) && pub.links.some((l) => l && l.url);
        const hasBibtex = Boolean(pub.bibtex && pub.bibtex.trim());
        let bibtexPanel = null;
        let linksRow = null;

        if (hasLinks || hasBibtex) {
          const actionNodes = [];

          (pub.links || []).forEach((link) => {
            if (!link || !link.url) return;
            const external = isExternalUrl(link.url);
            actionNodes.push(
              el(
                "a",
                {
                  className: "pub-link",
                  href: link.url,
                  target: external ? "_blank" : null,
                  rel: external ? "noopener noreferrer" : null
                },
                [
                  el("span", { textContent: link.label }),
                  external ? svgIcon("icon-arrow-up-right") : null
                ]
              )
            );
          });

          if (hasBibtex) {
            bibtexCounter += 1;
            const panelId = `bibtex-${bibtexCounter}`;

            const copyBtn = el("button", {
              type: "button",
              className: "bibtex-copy",
              textContent: ui.copy || "Copiar"
            });

            bibtexPanel = el(
              "div",
              { className: "bibtex-panel", id: panelId, hidden: true },
              [
                el("div", { className: "bibtex-header" }, [
                  el("span", { className: "bibtex-label", textContent: "BibTeX" }),
                  copyBtn
                ]),
                el("pre", { className: "bibtex-code", textContent: pub.bibtex.trim() })
              ]
            );

            const toggleBtn = el("button", {
              type: "button",
              className: "pub-bibtex-btn",
              "aria-expanded": "false",
              "aria-controls": panelId,
              textContent: "BibTeX"
            });

            actionNodes.push(toggleBtn);
          }

          linksRow = el("div", { className: "pub-links" }, actionNodes);
        }

        const venueText = pickLocalized(pub.venue, currentLang);
        const typeText = pickLocalized(pub.type, currentLang);

        return el("li", { className: "pub-item" }, [
          el("h3", { className: "pub-title", textContent: pub.title }),
          authorsChildren.length ? el("p", { className: "pub-authors" }, authorsChildren) : null,
          el("div", { className: "pub-meta" }, [
            venueText ? el("span", { className: "pub-venue", textContent: venueText }) : null,
            typeText ? el("span", { className: "badge", textContent: typeText }) : null
          ]),
          linksRow,
          bibtexPanel
        ]);
      });

      return el("div", { className: "pub-year-group" }, [
        el("div", { className: "pub-year", textContent: year }),
        el("ul", { className: "pub-list" }, pubCards)
      ]);
    });

    container.replaceChildren(...yearGroups);
  }

  function copyToClipboard(text, button, ui) {
    const original = (ui && ui.copy) || "Copiar";
    const okLabel = (ui && ui.copied) || "Copiado";
    const errLabel = (ui && ui.copyError) || "Erro";

    function feedback(message) {
      button.textContent = message;
      window.setTimeout(() => {
        button.textContent = original;
      }, 1800);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => feedback(okLabel),
        () => fallbackCopy(text, feedback, okLabel, errLabel)
      );
    } else {
      fallbackCopy(text, feedback, okLabel, errLabel);
    }
  }

  function fallbackCopy(text, feedback, okLabel, errLabel) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      feedback(okLabel);
    } catch (e) {
      feedback(errLabel);
    }
    document.body.removeChild(textarea);
  }

  /* ------------------------------------------------------------------------
     4. Experiência Profissional e Ensino
     ------------------------------------------------------------------------ */
  function renderExperience(locale) {
    const list = document.getElementById("experience-list");
    if (!list || !Array.isArray(locale.experience)) return;

    const items = locale.experience.map((item) =>
      el("li", { className: "timeline-item" }, [
        el("div", { className: "timeline-period", textContent: item.period }),
        el("div", { className: "timeline-body" }, [
          el("div", { className: "timeline-title-row" }, [
            el("h3", { className: "timeline-title", textContent: item.role }),
            item.badge ? el("span", { className: "badge", textContent: item.badge }) : null
          ]),
          item.organization ? el("p", { className: "timeline-org", textContent: item.organization }) : null,
          item.description ? el("p", { className: "timeline-detail", textContent: item.description }) : null
        ])
      ])
    );

    list.replaceChildren(...items);
  }

  /* ------------------------------------------------------------------------
     5. Rodapé simples
     ------------------------------------------------------------------------ */
  function renderFooter(locale) {
    const container = document.getElementById("footer-container");
    if (!container) return;

    const footer = locale.footer || {};
    const ui = locale.ui || {};
    const year = footer.year || new Date().getFullYear();
    const name = footer.copyrightName || (data.profile && data.profile.name) || "Anne C. Rocha";
    const note = footer.note ? ` · ${footer.note}` : "";

    const copyright = el("p", {
      textContent: `© ${year} ${name}${note}`
    });

    const email = data.profile && data.profile.email;
    const links = el("div", { className: "footer-links" }, [
      email ? el("a", { href: `mailto:${email}`, textContent: email }) : null,
      el("a", { className: "footer-top", href: "#topo", textContent: ui.backToTop || "Voltar ao topo ↑" })
    ]);

    container.replaceChildren(copyright, links);
  }

  /* ------------------------------------------------------------------------
     Renderização completa
     ------------------------------------------------------------------------ */
  function renderAll() {
    const locale = getLocale();
    renderChrome(locale);
    renderProfile(locale);
    renderEducation(locale);
    renderPublications(locale);
    renderExperience(locale);
    renderFooter(locale);
  }

  setupThemeToggle();
  setupLanguageMenu();
  setupPublicationActions();

  // Se o HTML já veio pré-renderizado no idioma inicial (pt), evita recriar o DOM (CLS = 0)
  const hasPrerenderedContent = Boolean(document.querySelector("#profile-container .hero-text"));
  if (currentLang === data.defaultLanguage && hasPrerenderedContent) {
    renderChrome(getLocale());
  } else {
    renderAll();
  }
  document.documentElement.removeAttribute("data-lang-pending");
})();
