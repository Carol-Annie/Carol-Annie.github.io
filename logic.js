/**
 * Sistema de animações minimalistas de Lógicas de Descrição, Ontologias
 * e Mudança de Crenças:
 *
 * 1) Hero Canvas (#logic-canvas):
 *    Reticulado conceitual (⊤ → ⊥) com operadores de Lógicas de Descrição,
 *    pulsos de inferência, efeito sutil de "contração / reparo" de arestas,
 *    micro-axiomas que aparecem e se dissolvem suavemente (ex.: C ⊑ D, K ÷ φ,
 *    ∃r.C ⊑ D, K ⊨ α) e cascata interativa ao clicar.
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

  let palette = {
    isDark: false,
    bg: "#F9F8F5",
    accent: { r: 42, g: 92, b: 82 },
    muted: { r: 90, g: 98, b: 93 },
    border: { r: 223, g: 221, b: 214 }
  };
  let heroVisible = true;
  let pageVisible = !document.hidden;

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

  /* ========================================================================
     1) HERO: Reticulado de Lógicas de Descrição + Reparo + Axiomas
     ======================================================================== */
  const hero = (function createHeroLattice() {
    const canvas = document.getElementById("logic-canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    let width = 0;
    let height = 0;
    let dpr = 1;
    const pointer = { x: null, y: null, active: false };

    const SYMBOL_DEFS = [
      { symbol: "⊤", nx: 0.50, ny: 0.10, size: 20, accent: true },
      { symbol: "∃", nx: 0.20, ny: 0.24, size: 17, accent: false },
      { symbol: "∀", nx: 0.80, ny: 0.23, size: 17, accent: false },
      { symbol: "⊑", nx: 0.50, ny: 0.30, size: 19, accent: true },
      { symbol: "⊓", nx: 0.12, ny: 0.45, size: 16, accent: false },
      { symbol: "≡", nx: 0.36, ny: 0.46, size: 17, accent: false },
      { symbol: "⊔", nx: 0.65, ny: 0.45, size: 17, accent: false },
      { symbol: "¬", nx: 0.89, ny: 0.47, size: 17, accent: false },
      { symbol: "⊢", nx: 0.22, ny: 0.63, size: 16, accent: false },
      { symbol: "⊨", nx: 0.50, ny: 0.62, size: 19, accent: true },
      { symbol: "÷", nx: 0.78, ny: 0.63, size: 16, accent: false },
      { symbol: "→", nx: 0.34, ny: 0.78, size: 15, accent: false },
      { symbol: "∗", nx: 0.67, ny: 0.77, size: 16, accent: false },
      { symbol: "⊥", nx: 0.50, ny: 0.84, size: 18, accent: false }
    ];

    const EDGES = [
      [0, 1], [0, 3], [0, 2],
      [1, 3], [2, 3],
      [1, 4], [1, 5],
      [3, 5], [3, 6],
      [2, 6], [2, 7],
      [4, 8], [5, 8], [5, 9],
      [6, 9], [6, 10], [7, 10],
      [8, 11], [9, 11], [9, 12], [10, 12],
      [11, 13], [12, 13]
    ];

    // Pequenas fórmulas reais da área de pesquisa exibidas na base do reticulado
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

    const nodes = SYMBOL_DEFS.map((def, i) => ({
      ...def,
      phase: i * 1.13 + 0.35,
      speed: 0.36 + (i % 5) * 0.07,
      ampX: 3.8 + (i % 3) * 1.3,
      ampY: 3.2 + ((i + 1) % 3) * 1.2,
      x: 0,
      y: 0,
      glow: 0
    }));

    const pulses = [];
    const ripples = [];
    let repairedEdge = { index: -1, timer: 0, duration: 0 };
    let nextPulseAt = 0.4;
    let nextRepairAt = 3.2;

    let axiomIndex = 0;
    let axiomTimer = 0;
    const AXIOM_CYCLE = 3.8;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateNodes(0);
    }

    function updateNodes(t) {
      const compact = height < 200;
      const padX = compact ? 22 : 16;
      const padTop = compact ? 10 : 8;
      const bottomReserve = compact ? 24 : 30;
      const innerW = Math.max(10, width - padX * 2);
      const innerH = Math.max(10, height - padTop - bottomReserve);
      const ampScale = compact ? 0.45 : 1;

      nodes.forEach((n) => {
        const bx = padX + n.nx * innerW;
        const by = padTop + n.ny * innerH;
        const dx = reducedMotionQuery.matches ? 0 : Math.sin(t * n.speed + n.phase) * n.ampX * ampScale;
        const dy = reducedMotionQuery.matches ? 0 : Math.cos(t * n.speed * 0.88 + n.phase) * n.ampY * ampScale;
        n.x = bx + dx;
        n.y = by + dy;
      });
    }

    function spawnPulse(edgeIndex, reverse) {
      const edge = EDGES[edgeIndex];
      if (!edge) return;
      pulses.push({
        from: reverse ? edge[1] : edge[0],
        to: reverse ? edge[0] : edge[1],
        progress: 0,
        duration: 1.25 + Math.random() * 0.75
      });
    }

    function triggerCascade(cx, cy) {
      ripples.push({ x: cx, y: cy, r: 6, alpha: 0.55 });
      let closestIdx = 0;
      let minDist = Infinity;
      nodes.forEach((n, idx) => {
        const d = Math.hypot(n.x - cx, n.y - cy);
        if (d < minDist) {
          minDist = d;
          closestIdx = idx;
        }
      });

      nodes[closestIdx].glow = 1;
      EDGES.forEach(([a, b], idx) => {
        if (a === closestIdx) spawnPulse(idx, false);
        else if (b === closestIdx) spawnPulse(idx, true);
      });
    }

    function pointerProximity(x, y) {
      if (!pointer.active || pointer.x === null) return 0;
      const d = Math.hypot(x - pointer.x, y - pointer.y);
      const radius = 95;
      return d >= radius ? 0 : 1 - d / radius;
    }

    function step(dt, t) {
      updateNodes(t);

      // Pulsos de inferência periódicos
      if (t >= nextPulseAt && pulses.length < 4) {
        spawnPulse(Math.floor(Math.random() * EDGES.length), Math.random() < 0.25);
        nextPulseAt = t + 0.65 + Math.random() * 0.9;
      }

      // Simulação sutil de contração / reparo de ontologia em uma aresta
      if (repairedEdge.index >= 0) {
        repairedEdge.timer += dt;
        if (repairedEdge.timer >= repairedEdge.duration) {
          repairedEdge.index = -1;
        }
      } else if (t >= nextRepairAt) {
        repairedEdge = {
          index: 4 + Math.floor(Math.random() * (EDGES.length - 6)),
          timer: 0,
          duration: 2.2
        };
        nextRepairAt = t + 4.5 + Math.random() * 2.5;
      }

      // Avança pulsos
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        p.progress += dt / p.duration;
        if (p.progress >= 1) {
          nodes[p.to].glow = Math.max(nodes[p.to].glow, 0.72);
          pulses.splice(i, 1);
        }
      }

      // Decaimento do brilho dos nós
      nodes.forEach((n) => {
        n.glow = Math.max(0, n.glow - dt * 1.1);
      });

      // Ondas de clique
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.r += dt * 115;
        rp.alpha -= dt * 0.85;
        if (rp.alpha <= 0) ripples.splice(i, 1);
      }

      // Rotação de micro-axiomas
      axiomTimer += dt;
      if (axiomTimer >= AXIOM_CYCLE) {
        axiomTimer = 0;
        axiomIndex = (axiomIndex + 1) % AXIOMS.length;
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const compact = height < 200;

      // 0. Ondas suaves ao clicar
      ripples.forEach((rp) => {
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(palette.accent, rp.alpha * 0.55);
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // 1. Arestas do reticulado (com animação pontilhada na aresta em "contração")
      ctx.lineWidth = 1;
      EDGES.forEach(([aIdx, bIdx], idx) => {
        const a = nodes[aIdx];
        const b = nodes[bIdx];
        const midX = (a.x + b.x) / 2;
        const midY = (a.y + b.y) / 2;
        const boost = pointerProximity(midX, midY);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);

        if (idx === repairedEdge.index && !reducedMotionQuery.matches) {
          const phase = repairedEdge.timer / repairedEdge.duration;
          const fade = 1 - Math.sin(phase * Math.PI) * 0.72;
          ctx.setLineDash([4, 4]);
          ctx.lineWidth = 1.25;
          ctx.strokeStyle = rgba(palette.accent, 0.78 * fade);
          ctx.stroke();

          // Pequeno marcador "×" discreto indicando remoção/reparo
          if (phase > 0.15 && phase < 0.85) {
            const xAlpha = Math.sin(((phase - 0.15) / 0.7) * Math.PI) * 0.92;
            ctx.setLineDash([]);
            ctx.fillStyle = palette.bg;
            ctx.beginPath();
            ctx.arc(midX, midY, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = rgba(palette.accent, xAlpha);
            ctx.font = '600 11px "Inter", system-ui, sans-serif';
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("×", midX, midY + 0.5);
          }
        } else if (boost > 0.05) {
          ctx.lineWidth = 1.2;
          ctx.strokeStyle = rgba(palette.accent, 0.42 + boost * 0.46);
          ctx.stroke();
        } else {
          ctx.strokeStyle = rgba(palette.accent, palette.isDark ? 0.34 : 0.28);
          ctx.stroke();
        }
        ctx.restore();
      });

      // 2. Pulsos de inferência percorrendo as arestas
      if (!reducedMotionQuery.matches) {
        pulses.forEach((p) => {
          const a = nodes[p.from];
          const b = nodes[p.to];
          const px = a.x + (b.x - a.x) * p.progress;
          const py = a.y + (b.y - a.y) * p.progress;
          const fade = Math.sin(p.progress * Math.PI);

          ctx.beginPath();
          ctx.arc(px, py, 2.9, 0, Math.PI * 2);
          ctx.fillStyle = rgba(palette.accent, 0.95 * fade);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 7, 0, Math.PI * 2);
          ctx.fillStyle = rgba(palette.accent, 0.26 * fade);
          ctx.fill();
        });
      }

      // 3. Nós com símbolos lógicos
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      nodes.forEach((n) => {
        const boost = Math.max(pointerProximity(n.x, n.y), n.glow);
        const fontSize = Math.round(compact ? n.size * 0.78 : n.size);
        const radius = fontSize * 0.76;

        // Halo opaco para que as arestas não atravessem o glifo
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = palette.bg;
        ctx.fill();

        if (n.accent || boost > 0.08) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(palette.accent, n.accent ? 0.42 + boost * 0.48 : 0.18 + boost * 0.50);
          ctx.lineWidth = n.accent ? 1.2 : 1;
          ctx.stroke();
        }

        ctx.font = `500 ${fontSize}px ${MATH_FONT}`;
        if (n.accent) {
          ctx.fillStyle = rgba(palette.accent, 1);
        } else if (boost > 0.05) {
          ctx.fillStyle = rgba(palette.accent, 0.74 + boost * 0.26);
        } else {
          ctx.fillStyle = rgba(palette.accent, palette.isDark ? 0.72 : 0.68);
        }
        ctx.fillText(n.symbol, n.x, n.y + 0.5);
      });

      // 4. Micro-axioma animado na base do visual
      const axiomText = AXIOMS[axiomIndex];
      const axiomAlpha = reducedMotionQuery.matches
        ? 0.80
        : Math.sin((axiomTimer / AXIOM_CYCLE) * Math.PI) * 0.92;
      ctx.font = `italic 500 ${compact ? 12 : 13}px ${MATH_FONT}`;
      ctx.fillStyle = rgba(palette.accent, Math.min(0.92, axiomAlpha));
      ctx.fillText(axiomText, width / 2, height - (compact ? 10 : 12));
    }

    const wrapper = canvas.parentElement;
    wrapper.addEventListener("pointermove", (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      if (reducedMotionQuery.matches) draw();
    });

    wrapper.addEventListener("pointerleave", () => {
      pointer.active = false;
      pointer.x = null;
      pointer.y = null;
      if (reducedMotionQuery.matches) draw();
    });

    wrapper.addEventListener("click", (event) => {
      if (reducedMotionQuery.matches) return;
      const rect = canvas.getBoundingClientRect();
      triggerCascade(event.clientX - rect.left, event.clientY - rect.top);
    });

    return { resize, step, draw };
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
          // Maioria fica delicadamente nas margens laterais fora do texto
          inMargin = true;
          const leftSide = i % 2 === 0;
          const pad = 18;
          const span = Math.max(20, sideMargin - pad * 2);
          x = leftSide ? pad + r1 * span : width - pad - r1 * span;
        } else {
          // Poucos símbolos bem sutis espalhados pelo centro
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

      // Evita reposicionar símbolos quando apenas a barra do navegador mobile recolhe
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
        // Envolve suavemente com paralaxe de rolagem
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

      // Linhas pontilhadas efêmeras conectando símbolos próximos nas margens
      ctx.save();
      ctx.lineWidth = 0.75;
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
     Loop unificado + observadores de tema e movimento reduzido
     ======================================================================== */
  let rafId = null;
  let resizeRafId = null;
  let scrollRafId = null;
  let lastTime = 0;
  let elapsed = 0;

  function renderStatic() {
    if (ambient) ambient.draw(0);
    if (hero) hero.draw();
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTime = 0;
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
    if (hero && heroVisible) {
      hero.step(dt, elapsed);
      hero.draw();
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function start() {
    stopLoop();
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
      if (hero) hero.resize();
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

  // Pausa a animação quando a aba está oculta (economia de bateria no celular)
  document.addEventListener("visibilitychange", () => {
    pageVisible = !document.hidden;
    if (pageVisible) {
      start();
    } else {
      stopLoop();
    }
  });

  // Pausa o reticulado do topo quando ele sai da área visível
  const heroCanvasEl = document.getElementById("logic-canvas");
  if (heroCanvasEl && typeof window.IntersectionObserver === "function") {
    const observer = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0] ? entries[0].isIntersecting : true;
        if (heroVisible && hero && reducedMotionQuery.matches) hero.draw();
      },
      { threshold: 0 }
    );
    observer.observe(heroCanvasEl);
  }

  // Redesenha quando as webfonts terminam de carregar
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

  function initLayout() {
    palette = readPalette();
    if (ambient) ambient.refreshAlpha();
    if (ambient) ambient.resize(true);
    if (hero) hero.resize();
    start();
  }

  // Adia leitura de layout/estilos para o próximo frame evitando forced reflow na carga
  window.requestAnimationFrame(initLayout);
})();
