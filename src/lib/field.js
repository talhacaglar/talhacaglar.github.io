/*
 * Footer field: a dot-matrix "heat" animation.
 *
 * A density field is built every frame from three sources:
 *   1. a base along the bottom edge whose height follows three summed sine waves,
 *   2. round blobs that rise from the base, swaying sideways and shrinking as they
 *      climb; each adds a Gaussian bump, so neighbours melt into each other,
 *   3. one extra blob that follows the pointer while it is over the field; a click
 *      or tap releases a new blob from that spot.
 * Optionally a word (options.word) is stamped into the field just above the base,
 * so the blobs rise out of it and the dots spell it.
 * The field is then drawn as a grid of square dots with 4×4 ordered dithering:
 * a dot is lit when its density beats the Bayer threshold for its position, and
 * its colour comes from a ramp indexed by density.
 *
 * Runs at most 30 fps, stops while off screen, and draws one still frame when the
 * visitor prefers reduced motion.
 *
 * Ported from design-lab/simple/field.js. Browser only: import it dynamically.
 * mountField returns a function that stops the animation and removes the canvas.
 */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const PALETTES = {
  // low density → high density
  dark: ["#1a2c78", "#2241b5", "#2d5ae0", "#4876ec", "#7499f2", "#a9c2f7", "#e6eefd"],
  // Electric blue at the edges turning cyan where the field is densest.
  vivid: ["#2338e6", "#2b55ff", "#2f7bff", "#22a2ff", "#16c6f2", "#3fe2f2", "#a8f7ff"],
  light: ["#d7e2fb", "#b0c6f5", "#82a3ee", "#5480e5", "#2d5dd7", "#1c43ad", "#0e2770"],
};

export const mountField = (host, options = {}) => {
  const o = {
    pitch: 5, // distance between dot centres, CSS px
    dot: 2, // dot size, CSS px
    palette: "dark",
    word: "", // optional text drawn into the field
    wordFont: "600 {size}px system-ui, sans-serif",
    ...options,
  };
  const ramp = Array.isArray(o.palette) ? o.palette : PALETTES[o.palette] || PALETTES.dark;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  // Every listener goes through this signal, so teardown removes them all.
  const ac = new AbortController();
  const on = { signal: ac.signal };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  // Seeded random so every load starts from the same picture.
  let seed = 7;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

  let W = 0, H = 0, dpr = 1, cols = 0, rows = 0;
  let field = new Float32Array(0), wave = new Float32Array(0), word = null;
  let blobs = [], resting = 0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, power: 0, target: 0 };

  const spawn = (anywhere) => {
    const r = 22 + rnd() * 34;
    return {
      x: W * (0.04 + rnd() * 0.92),
      y: anywhere ? rnd() * (H + r) : H + r * 0.4,
      r,
      rise: 10 + rnd() * 18,
      sway: 5 + rnd() * 20,
      freq: 0.2 + rnd() * 0.5,
      phase: rnd() * Math.PI * 2,
      age: 0,
    };
  };

  const resize = () => {
    const box = host.getBoundingClientRect();
    W = Math.max(300, Math.round(box.width));
    H = Math.round(box.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    cols = Math.ceil(W / o.pitch);
    rows = Math.ceil(H / o.pitch);
    field = new Float32Array(cols * rows);
    wave = new Float32Array(cols);
    seed = 7;
    resting = Math.max(8, Math.min(24, Math.round(W / 70)));
    blobs = Array.from({ length: resting }, () => spawn(true));
    stampWord();
  };

  // Rasterise the word at one pixel per cell; its alpha becomes extra density.
  const stampWord = () => {
    word = null;
    if (!o.word) return;
    const off = document.createElement("canvas");
    off.width = cols;
    off.height = rows;
    const g = off.getContext("2d");
    let size = rows * 0.62;
    g.font = o.wordFont.replace("{size}", size);
    const fit = (cols * 0.92) / g.measureText(o.word).width;
    if (fit < 1) size *= fit;
    g.font = o.wordFont.replace("{size}", size);
    g.textAlign = "center";
    g.textBaseline = "alphabetic";
    g.fillText(o.word, cols / 2, rows - Math.max(3, rows * 0.1));
    const px = g.getImageData(0, 0, cols, rows).data;
    word = new Float32Array(cols * rows);
    for (let i = 0; i < word.length; i++) word[i] = px[i * 4 + 3] / 255;
  };

  // Add a Gaussian bump of radius r and weight w centred at (cx, cy).
  const splat = (cx, cy, r, w) => {
    const reach = r * 2.4;
    const c0 = Math.max(0, Math.floor((cx - reach) / o.pitch));
    const c1 = Math.min(cols - 1, Math.ceil((cx + reach) / o.pitch));
    const r0 = Math.max(0, Math.floor((cy - reach) / o.pitch));
    const r1 = Math.min(rows - 1, Math.ceil((cy + reach) / o.pitch));
    const inv = 1 / (r * r);
    for (let row = r0; row <= r1; row++) {
      const dy = (row + 0.5) * o.pitch - cy;
      const base = row * cols;
      for (let col = c0; col <= c1; col++) {
        const dx = (col + 0.5) * o.pitch - cx;
        field[base + col] += w * Math.exp(-(dx * dx + dy * dy) * inv);
      }
    }
  };

  let clock = 0;

  const step = (dt) => {
    clock += dt;
    field.fill(0);

    // 1. Wavy base.
    for (let col = 0; col < cols; col++) {
      const x = (col + 0.5) * o.pitch;
      wave[col] =
        14 * Math.sin(x * 0.012 + clock * 0.55) +
        8 * Math.sin(x * 0.031 - clock * 0.9) +
        3 * Math.sin(x * 0.07 + clock * 1.7);
    }
    for (let row = 0; row < rows; row++) {
      const lift = H - (row + 0.5) * o.pitch - 12;
      if (lift > 230) continue;
      const base = row * cols;
      for (let col = 0; col < cols; col++) field[base + col] = Math.exp(-(lift - wave[col]) / 36);
    }

    // Word, with a slow shimmer running across it.
    if (word) {
      for (let row = 0; row < rows; row++) {
        const base = row * cols;
        for (let col = 0; col < cols; col++) {
          const w = word[base + col];
          if (w) field[base + col] += w * (0.62 + 0.18 * Math.sin(col * 0.09 - row * 0.05 + clock * 1.4));
        }
      }
    }

    // 2. Rising blobs.
    for (let i = 0; i < blobs.length; i++) {
      let b = blobs[i];
      b.age += dt;
      b.y -= b.rise * dt;
      if (b.y < -b.r) {
        // Extra blobs released by clicks are dropped once they leave.
        if (i >= resting) { blobs.splice(i--, 1); continue; }
        b = blobs[i] = spawn(false);
      }
      const height = Math.min(1, Math.max(0, b.y / H));
      const fade = Math.min(1, b.y / (H * 0.5));
      if (fade <= 0) continue;
      splat(b.x + Math.sin(b.age * b.freq + b.phase) * b.sway, b.y, b.r * (0.45 + 0.55 * height), fade);
    }

    // 3. Pointer blob, eased in and out.
    pointer.power += (pointer.target - pointer.power) * Math.min(1, dt * 5);
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 10);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 10);
    if (pointer.power > 0.01) splat(pointer.x, pointer.y, 46, 1.15 * pointer.power);
  };

  // One path per colour keeps fill calls to a handful per frame.
  const buckets = ramp.map(() => []);
  const draw = () => {
    for (const b of buckets) b.length = 0;
    const n = ramp.length;
    for (let row = 0; row < rows; row++) {
      const base = row * cols;
      for (let col = 0; col < cols; col++) {
        const raw = field[base + col];
        if (raw <= 0.05) continue;
        const v = Math.pow(Math.min(1, (raw - 0.05) / 0.95), 0.8);
        if (v <= BAYER[(row & 3) * 4 + (col & 3)]) continue;
        buckets[Math.min(n - 1, Math.floor(Math.pow(v, 1.3) * n))].push(col, row);
      }
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const inset = (o.pitch - o.dot) / 2;
    for (let i = 0; i < n; i++) {
      const cells = buckets[i];
      if (!cells.length) continue;
      ctx.fillStyle = ramp[i];
      ctx.beginPath();
      for (let k = 0; k < cells.length; k += 2) ctx.rect(cells[k] * o.pitch + inset, cells[k + 1] * o.pitch + inset, o.dot, o.dot);
      ctx.fill();
    }
  };

  let visible = false, raf = 0, last = 0, pending = 0;
  const FRAME = 1 / 30;
  const tick = (now) => {
    raf = 0;
    const dt = Math.min(0.1, (now - (last || now)) / 1000);
    last = now;
    pending += dt;
    if (pending >= FRAME) {
      step(reduce.matches ? 0 : pending);
      draw();
      pending = 0;
    }
    if (visible && !reduce.matches) raf = requestAnimationFrame(tick);
  };
  const start = () => {
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  };

  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
  });
  seen.observe(host);

  host.addEventListener("pointermove", (e) => {
    if (reduce.matches) return;
    const box = canvas.getBoundingClientRect();
    pointer.tx = e.clientX - box.left;
    pointer.ty = e.clientY - box.top;
    if (pointer.power < 0.01) {
      pointer.x = pointer.tx;
      pointer.y = pointer.ty;
    }
    pointer.target = 1;
  }, on);
  host.addEventListener("pointerleave", () => (pointer.target = 0), on);
  host.addEventListener("pointerdown", (e) => {
    if (reduce.matches || blobs.length > resting + 12) return;
    const box = canvas.getBoundingClientRect();
    const b = spawn(false);
    b.x = e.clientX - box.left;
    b.y = Math.max(H * 0.5, e.clientY - box.top);
    b.r = 30 + rnd() * 16;
    b.rise = 34 + rnd() * 14;
    blobs.push(b);
  }, on);
  // The word may use a web font that is still loading.
  if (o.word && document.fonts) document.fonts.ready.then(() => { if (!ac.signal.aborted) { stampWord(); step(0); draw(); } });

  let timer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      resize();
      step(0);
      draw();
    }, 120);
  }, on);

  resize();
  // Let the blobs spread out before the first still frame.
  for (let i = 0; i < 40; i++) step(0.25);
  draw();

  return () => {
    ac.abort();
    seen.disconnect();
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    canvas.remove();
  };
};
