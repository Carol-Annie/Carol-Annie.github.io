/**
 * Animações minimalistas de Lógicas de Descrição, Ontologias e Mudança de Crenças:
 *
 * 1) Axiomas rotativos abaixo do ícone de Aristóteles (#hero-axiom):
 *    Fórmulas reais da área de pesquisa (C ⊑ D, ∃r.C ⊑ D, K ÷ φ, K ⊨ α, etc.)
 *    que alternam suavemente com transição de fade. Clicar no busto ou na fórmula
 *    avança imediatamente para o próximo axioma.
 *
 * 2) Campo Ambiente (#ambient-logic-canvas):
 *    Símbolos e pequenas fórmulas lógicas espalhados por toda a página,
 *    priorizando as margens laterais para manter a leitura cristalina, com
 *    paralaxe leve ao rolar e conexões efêmeras entre símbolos próximos.
 *
 * Respeita prefers-reduced-motion e alternância instantânea claro/escuro.
 */
(function () {
  "use strict";

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };
  const colorSchemeQuery = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;

  const MATH_FONT = '"Source Serif 4", "Cambria Math", "STIX Two Math", "Noto Sans Math", "Segoe UI Symbol", "Apple Symbols", "DejaVu Sans", Georgia, serif';

  function onMediaChange(mediaQuery, callback) {
    if (!mediaQuery) return;
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", callback);
    } else if (typeof mediaQuery.addListener === "function") {
      mediaQuery.addListener(callback);
    }
  }

  function parseHexToRgb(hex) {
    const clean = hex.trim().replace("#", "");
    if (clean.length !== 6) return { r: 42, g: 92, b: 82 };
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function rgba(rgb, alpha) {
    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
  }

  function readPalette() {
    const styles = getComputedStyle(document.documentElement);
    const bgHex = (styles.getPropertyValue("--bg") || "#F9F8F5").trim();
    const bgRgb = parseHexToRgb(bgHex);
    const isDark = (bgRgb.r * 0.299 + bgRgb.g * 0.587 + bgRgb.b * 0.114) < 120;
    return {
      isDark,
      bg: bgHex,
      accent: parseHexToRgb(styles.getPropertyValue("--accent") || "#2A5C52"),
      muted: parseHexToRgb(styles.getPropertyValue("--text-muted") || "#5A625D"),
      border: parseHexToRgb(styles.getPropertyValue("--border") || "#DFDDD6")
    };
  }

  let palette = {
    isDark: false,
    bg: "#F9F8F5",
    accent: { r: 42, g: 92, b: 82 },
    muted: { r: 90, g: 98, b: 93 },
    border: { r: 223, g: 221, b: 214 }
  };

  let pageVisible = !document.hidden;

  /* ========================================================================
     1) AXIOMAS ROTATIVOS abaixo do busto de Aristóteles
     ======================================================================== */
  const heroAxioms = (function createHeroAxioms() {
    const el = document.getElementById("hero-axiom");
    const visual = el ? el.closest(".hero-visual") : null;
    if (!el) return null;

    const AXIOMS = [
      "C ⊑ D",
      "∃r.C ⊑ D",
      "A ⊓ B ⊑ ⊥",
      "K ⊨ α",
      "K ÷ φ",
      "C ≡ ∃r.⊤",
      "K ∗ φ ⊨ φ",
      "∀r.¬C ⊑ D",
      "α ⊢ β"
    ];

    let index = 0;
    let intervalId = null;
    let swapTimeoutId = null;
    const INTERVAL_MS = 3400;
    const FADE_MS = 420;

    function showNext() {
      if (swapTimeoutId) window.clearTimeout(swapTimeoutId);
      el.classList.remove("is-visible");
      swapTimeoutId = window.setTimeout(() => {
        index = (index + 1) % AXIOMS.length;
        el.textContent = AXIOMS[index];
        el.classList.add("is-visible");
      }, reducedMotionQuery.matches ? 0 : FADE_MS);
    }

    function stop() {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
      if (swapTimeoutId !== null) {
        window.clearTimeout(swapTimeoutId);
        swapTimeoutId = null;
      }
    }

    function start() {
      stop();
      el.classList.add("is-visible");
      if (!pageVisible) return;
      intervalId = window.setInterval(showNext, INTERVAL_MS);
    }

    if (visual) {
      visual.addEventListener("click", () => {
        if (intervalId !== null) {
          window.clearInterval(intervalId);
          intervalId = null;
        }
        showNext();
        if (pageVisible) {
          intervalId = window.setInterval(showNext, INTERVAL_MS);
        }
      });
    }

    return { start, stop };
  })();

  /* ========================================================================
     2) AMBIENTE: Símbolos e axiomas espalhados sutilmente pela página
     ======================================================================== */
  const ambient = (function createAmbientField() {
    const canvas = document.getElementById("ambient-logic-canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    let width = 0;
    let height = 0;
    let lastPopW = 0;
    let lastPopH = 0;
    let dpr = 1;
    let items = [];

    const GLYPHS = [
      "⊑", "⊓", "⊔", "∃", "∀", "¬", "⊤", "⊥", "⊨", "⊢", "≡", "→", "∧", "∨", "÷", "∗", "⊆",
      "C ⊑ D", "K ÷ φ", "K ⊨ α", "¬⊥", "∃r.C"
    ];

    function seeded(seed) {
      const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
      return x - Math.floor(x);
    }

    function populate() {
      items = [];
      const contentWidth = Math.min(820, width);
      const sideMargin = Math.max(0, (width - contentWidth) / 2);
      const hasMargins = sideMargin >= 56;
      const count = hasMargins ? 26 : 12;

      for (let i = 0; i < count; i += 1) {
        const r1 = seeded(i * 3 + 1);
        const r2 = seeded(i * 3 + 2);
        const r3 = seeded(i * 3 + 3);
        const r4 = seeded(i * 7 + 5);

        let x;
        let inMargin = false;
        if (hasMargins && r4 < 0.82) {
          inMargin = true;
          const leftSide = i % 2 === 0;
          const pad = 18;
          const span = Math.max(20, sideMargin - pad * 2);
          x = leftSide ? pad + r1 * span : width - pad - r1 * span;
        } else {
          x = 24 + r1 * (width - 48);
        }

        const isFormula = i % 6 === 0 && hasMargins && inMargin;
        const glyph = isFormula
          ? GLYPHS[17 + (i % (GLYPHS.length - 17))]
          : GLYPHS[i % 17];

        items.push({
          glyph,
          isFormula,
          baseX: x,
          y: r2 * height,
          size: isFormula ? 12 + r3 * 2.5 : 14 + r3 * 8,
          speedY: 4.5 + r3 * 7.5,
          swayAmp: 6 + r4 * 10,
          swaySpeed: 0.22 + r1 * 0.28,
          phase: r2 * Math.PI * 2,
          parallax: 0.04 + r3 * 0.09,
          rot: (r4 - 0.5) * 0.22,
          inMargin,
          baseAlpha: inMargin
            ? (palette.isDark ? 0.30 : 0.28) + r3 * 0.14
            : (palette.isDark ? 0.11 : 0.10) + r3 * 0.05
        });
      }
    }

    function resize(forcePopulate) {
      const nextW = Math.max(1, window.innerWidth);
      const nextH = Math.max(1, window.innerHeight);
      const widthChanged = Math.abs(nextW - lastPopW) >= 24;
      const heightJumped = Math.abs(nextH - lastPopH) >= 140;

      width = nextW;
      height = nextH;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (forcePopulate || items.length === 0 || widthChanged || heightJumped) {
        lastPopW = width;
        lastPopH = height;
        populate();
      }
    }

    function refreshAlpha() {
      items.forEach((it, idx) => {
        const r3 = seeded(idx * 3 + 3);
        it.baseAlpha = it.inMargin
          ? (palette.isDark ? 0.30 : 0.28) + r3 * 0.14
          : (palette.isDark ? 0.11 : 0.10) + r3 * 0.05;
      });
    }

    function step(dt) {
      items.forEach((it) => {
        it.y -= it.speedY * dt;
        if (it.y < -30) {
          it.y = height + 30;
        }
      });
    }

    function draw(t) {
      ctx.clearRect(0, 0, width, height);
      const scrollY = window.scrollY || 0;
      const positions = [];

      items.forEach((it) => {
        const sway = reducedMotionQuery.matches ? 0 : Math.sin(t * it.swaySpeed + it.phase) * it.swayAmp;
        const x = it.baseX + sway;
        const rawY = it.y - scrollY * it.parallax;
        const span = height + 60;
        const y = (((rawY + 30) % span) + span) % span - 30;

        positions.push({ x, y, inMargin: it.inMargin });

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(it.rot);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = it.isFormula
          ? `italic 400 ${it.size.toFixed(1)}px ${MATH_FONT}`
          : `400 ${it.size.toFixed(1)}px ${MATH_FONT}`;
        const color = (it.isFormula || it.inMargin) ? palette.accent : palette.muted;
        ctx.fillStyle = rgba(color, it.baseAlpha);
        ctx.fillText(it.glyph, 0, 0);
        ctx.restore();
      });

      ctx.save();
      ctx.lineWidth = 0.85;
      ctx.setLineDash([2, 4]);
      for (let i = 0; i < positions.length; i += 1) {
        if (!positions[i].inMargin) continue;
        for (let j = i + 1; j < positions.length; j += 1) {
          if (!positions[j].inMargin) continue;
          const dist = Math.hypot(positions[i].x - positions[j].x, positions[i].y - positions[j].y);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * (palette.isDark ? 0.28 : 0.24);
            ctx.beginPath();
            ctx.moveTo(positions[i].x, positions[i].y);
            ctx.lineTo(positions[j].x, positions[j].y);
            ctx.strokeStyle = rgba(palette.accent, alpha);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    return { resize, step, draw, refreshAlpha };
  })();

  /* ========================================================================
     Loop + observadores de tema, visibilidade e movimento reduzido
     ======================================================================== */
  let rafId = null;
  let resizeRafId = null;
  let scrollRafId = null;
  let lastTime = 0;
  let elapsed = 0;

  function renderStatic() {
    if (ambient) ambient.draw(0);
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTime = 0;
    if (heroAxioms) heroAxioms.stop();
  }

  function tick(timestamp) {
    if (!pageVisible || reducedMotionQuery.matches) {
      stopLoop();
      return;
    }

    if (!lastTime) lastTime = timestamp;
    const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
    lastTime = timestamp;
    elapsed += dt;

    if (ambient) {
      ambient.step(dt);
      ambient.draw(elapsed);
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function start() {
    stopLoop();
    if (heroAxioms) heroAxioms.start();
    if (reducedMotionQuery.matches) {
      renderStatic();
      return;
    }
    if (pageVisible) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function handleThemeChange() {
    palette = readPalette();
    if (ambient) ambient.refreshAlpha();
    if (reducedMotionQuery.matches || !pageVisible) renderStatic();
  }

  function handleResize() {
    if (resizeRafId !== null) return;
    resizeRafId = window.requestAnimationFrame(() => {
      resizeRafId = null;
      if (ambient) ambient.resize(false);
      if (reducedMotionQuery.matches) renderStatic();
    });
  }

  if (typeof window.MutationObserver === "function") {
    const themeObserver = new MutationObserver(handleThemeChange);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });
  }

  onMediaChange(colorSchemeQuery, handleThemeChange);
  onMediaChange(reducedMotionQuery, start);

  document.addEventListener("visibilitychange", () => {
    pageVisible = !document.hidden;
    if (pageVisible) {
      start();
    } else {
      stopLoop();
    }
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (reducedMotionQuery.matches) renderStatic();
    });
  }

  window.addEventListener("resize", handleResize, { passive: true });
  window.addEventListener("scroll", () => {
    if (!reducedMotionQuery.matches || !ambient || scrollRafId !== null) return;
    scrollRafId = window.requestAnimationFrame(() => {
      scrollRafId = null;
      ambient.draw(0);
    });
  }, { passive: true });

  // Remove o comentário redundante e inicia os axiomas imediatamente
  function initLayout() {
    palette = readPalette();
    if (ambient) ambient.refreshAlpha();
    if (ambient) ambient.resize(true);
    start();
  }

  if (heroAxioms) heroAxioms.start();
  window.requestAnimationFrame(initLayout);
})();
