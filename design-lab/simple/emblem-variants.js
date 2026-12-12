/*
 * Simpler versions of two project drawings, to choose from:
 *   ekstre-a  three totals grow; the middle one drops into a sentence's slot
 *   ekstre-b  code adds up a sum; the result drops into the LLM's sentence
 *   ekstre-c  a receipt totals up; a speech bubble points at the total
 *   video-a   a 9:16 window slides along a wide video, lifts out and gets captions
 *   video-b   the LLM marks two pieces of a long timeline; they become one short clip
 *   video-c   just the short: a vertical frame, a voice and karaoke captions
 * Each draws in a 300×188 box scaled to its canvas, like the site's emblems.
 * The chosen ones move into src/lib/emblems.js.
 */
const BLUE = "#4d7dff";
const BLUE_DIM = "rgba(77,125,255,.38)";
const BLUE_FILL = "rgba(77,125,255,.10)";
const CYAN = "#3fe2f2";
const CYAN_BG = "rgba(12,30,36,.95)";
const TEXT = "#ececee";
const MUTED = "rgba(236,236,238,.5)";
const FAINT = "rgba(236,236,238,.22)";
const MONO = "'Fragment Mono', ui-monospace, monospace";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
const lerp = (a, b, k) => a + (b - a) * k;
/** Progress of a step that runs from a to b within the loop. */
const step = (u, a, b) => ease(clamp((u - a) / (b - a)));

const fit = (g, w, h, draw) => {
  const s = Math.min(w / 300, h / 188);
  g.save();
  g.translate((w - 300 * s) / 2, (h - 188 * s) / 2);
  g.scale(s, s);
  draw(g);
  g.restore();
};
const box = (g, x, y, w, h, r, line, bg, lw = 1) => {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  if (bg) { g.fillStyle = bg; g.fill(); }
  if (line) { g.strokeStyle = line; g.lineWidth = lw; g.stroke(); }
};
const bar = (g, x, y, w, color, h = 3) => { g.fillStyle = color; g.beginPath(); g.roundRect(x, y, w, h, h / 2); g.fill(); };
const dot = (g, x, y, r, color) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = color; g.fill(); };
const text = (g, s, x, y, color, size = 10, align = "left") => {
  g.font = `${size}px ${MONO}`;
  g.fillStyle = color;
  g.textAlign = align;
  g.textBaseline = "middle";
  g.fillText(s, x, y);
};
/** Loop position 0..1 and a fade-out over the last few percent. */
const loop = (t, T) => {
  const u = (t % T) / T;
  return [u, 1 - clamp((u - 0.93) / 0.07)];
};

// ------------------------------------------------------------ akilli-ekstre

const ekstreA = (g, w, h, t) => fit(g, w, h, (g) => {
  const [u, fade] = loop(t, 6.5);
  g.globalAlpha = fade;
  const vals = [30, 46, 24], xs = [104, 140, 176], base = 104, k = 1.15;
  const grow = step(u, 0.04, 0.34), pick = u > 0.42;
  vals.forEach((v, i) => {
    const hh = v * k * grow, on = pick && i === 1;
    g.fillStyle = on ? "rgba(63,226,242,.14)" : BLUE_FILL;
    g.fillRect(xs[i], base - hh, 20, hh);
    g.strokeStyle = on ? CYAN : BLUE;
    g.lineWidth = 1.2;
    g.strokeRect(xs[i] + 0.5, base - hh + 0.5, 19, hh);
    if (grow > 0.98) text(g, String(v), xs[i] + 10, base - hh - 9, on ? CYAN : TEXT, 10, "center");
  });
  bar(g, 96, base + 1, 108, BLUE_DIM, 1);

  // The sentence the LLM picked; its number comes from the bar.
  const s = step(u, 0.44, 0.56);
  g.globalAlpha = fade * s;
  box(g, 76, 124, 148, 28, 8, pick && u > 0.7 ? CYAN : BLUE_DIM, "rgba(13,15,21,.95)");
  bar(g, 88, 136, 40, MUTED);
  box(g, 136, 131, 26, 13, 3, u > 0.7 ? CYAN : BLUE_DIM, null);
  bar(g, 170, 136, 42, MUTED);
  g.globalAlpha = fade;
  const fly = step(u, 0.58, 0.7);
  if (u > 0.58 && u < 0.7) dot(g, lerp(150, 149, fly), lerp(base - 46 * k - 9, 137.5, fly), 2.6, CYAN);
  if (u >= 0.7) text(g, "46", 149, 138, CYAN, 9.5, "center");
  text(g, "numbers from code · words from the LLM", 150, 172, u > 0.7 ? CYAN : FAINT, 9, "center");
  g.globalAlpha = 1;
});

const ekstreB = (g, w, h, t) => fit(g, w, h, (g) => {
  const [u, fade] = loop(t, 6.5);
  g.globalAlpha = fade;
  // Code adds it up.
  const sum = "18 + 12 + 16";
  const typed = sum.slice(0, Math.floor(sum.length * step(u, 0.04, 0.3)));
  text(g, "code", 150, 26, FAINT, 9, "center");
  text(g, typed + (u > 0.34 ? "  = 46" : ""), 150, 46, u > 0.34 ? TEXT : MUTED, 12, "center");
  // The LLM's sentence, with a slot it may not fill itself.
  const filled = u > 0.62;
  text(g, "LLM", 150, 84, FAINT, 9, "center");
  box(g, 56, 96, 188, 52, 10, filled ? CYAN : BLUE_DIM, "rgba(13,15,21,.95)", filled ? 1.3 : 1);
  bar(g, 72, 112, 46, MUTED);
  bar(g, 126, 112, 30, MUTED);
  box(g, 164, 106, 30, 14, 3, filled ? CYAN : BLUE_DIM, filled ? CYAN_BG : null);
  bar(g, 202, 112, 26, MUTED);
  bar(g, 72, 130, 70, BLUE_DIM);
  bar(g, 150, 130, 50, BLUE_DIM);
  const fly = step(u, 0.44, 0.62);
  if (u > 0.44 && !filled) text(g, "46", lerp(176, 179, fly), lerp(46, 113, fly), CYAN, 12, "center");
  if (filled) text(g, "46", 179, 113, CYAN, 10, "center");
  g.globalAlpha = 1;
});

const ekstreC = (g, w, h, t) => fit(g, w, h, (g) => {
  const [u, fade] = loop(t, 6.5);
  g.globalAlpha = fade;
  // A receipt whose rows are added up into a total.
  const x = 64, y = 22, rw = 84, rh = 140;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x + rw, y);
  g.lineTo(x + rw, y + rh);
  for (let i = 0; i < 7; i++) g.lineTo(x + rw - (i + 0.5) * (rw / 7), y + rh + (i % 2 ? 0 : 5)), g.lineTo(x + rw - (i + 1) * (rw / 7), y + rh);
  g.closePath();
  g.fillStyle = "rgba(13,15,21,.95)";
  g.fill();
  g.strokeStyle = BLUE_DIM;
  g.lineWidth = 1;
  g.stroke();
  const rows = 6, read = step(u, 0.04, 0.4) * rows;
  for (let i = 0; i < rows; i++) {
    const ry = y + 18 + i * 14, done = i < read;
    bar(g, x + 12, ry, 34, done ? BLUE : BLUE_DIM);
    bar(g, x + 58, ry, 14, done ? BLUE : BLUE_DIM);
  }
  bar(g, x + 10, y + 108, rw - 20, BLUE_DIM, 1);
  const total = Math.round(46 * step(u, 0.04, 0.42));
  text(g, "total", x + 12, y + 122, MUTED, 9);
  text(g, String(total), x + rw - 12, y + 122, u > 0.42 ? CYAN : TEXT, 11, "right");
  // The LLM's explanation points at the total; it writes no number of its own.
  const s = step(u, 0.5, 0.62);
  g.globalAlpha = fade * s;
  box(g, 172, 66, 92, 44, 10, CYAN, CYAN_BG);
  g.beginPath();
  g.moveTo(176, 102);
  g.lineTo(162, 126);
  g.lineTo(188, 108);
  g.fillStyle = CYAN_BG;
  g.fill();
  bar(g, 184, 80, 64, CYAN);
  bar(g, 184, 90, 48, "rgba(63,226,242,.55)");
  g.setLineDash([2, 3]);
  g.strokeStyle = CYAN;
  g.beginPath();
  g.moveTo(162, 126);
  g.lineTo(x + rw - 2, y + 122);
  g.stroke();
  g.setLineDash([]);
  text(g, "LLM explains", 218, 54, MUTED, 9, "center");
  g.globalAlpha = 1;
});

// -------------------------------------------------------------- short-video

const captions = (g, cx, y, k, words = [[14], [20], [12]]) => {
  const total = words.reduce((n, [l]) => n + l, 0) + (words.length - 1) * 4;
  let x = cx - total / 2;
  const now = Math.floor(k * 9) % words.length;
  words.forEach(([l], i) => {
    bar(g, x, y, l, i === now ? CYAN : TEXT, 4);
    x += l + 4;
  });
};
const voice = (g, cx, y, t, n = 11) => {
  for (let i = 0; i < n; i++) {
    const a = 2 + Math.abs(Math.sin(t * 9 + i * 1.7)) * 7;
    g.fillStyle = BLUE;
    g.fillRect(cx - (n * 4.5) / 2 + i * 4.5, y - a / 2, 2, a);
  }
};
const subject = (g, cx, cy, color = "rgba(77,125,255,.3)") => {
  dot(g, cx, cy, 11, color);
  g.fillStyle = color;
  g.beginPath();
  g.ellipse(cx, cy + 30, 19, 13, 0, Math.PI, 0);
  g.fill();
};

const videoA = (g, w, h, t) => fit(g, w, h, (g) => {
  const [u, fade] = loop(t, 7);
  g.globalAlpha = fade;
  // A wide video; a 9:16 window looks for the part worth keeping.
  const vx = 30, vy = 48, vw = 150, vh = 84;
  box(g, vx, vy, vw, vh, 6, BLUE_DIM, "rgba(17,22,36,.95)");
  g.fillStyle = "rgba(77,125,255,.5)";
  g.beginPath();
  g.moveTo(vx + 69, vy + 33);
  g.lineTo(vx + 69, vy + 51);
  g.lineTo(vx + 84, vy + 42);
  g.fill();
  const ww = vh * 9 / 16;
  const slide = u < 0.42 ? vx + 4 + (vw - ww - 8) * (0.5 - 0.5 * Math.cos(step(u, 0.02, 0.4) * Math.PI * 1.5)) : vx + 4 + (vw - ww - 8) * 0.5;
  // Then it lifts out to the right, grows, and gets a voice and captions.
  const lift = step(u, 0.44, 0.62);
  const fx = lerp(slide, 196, lift), fy = lerp(vy, 30, lift), fh = lerp(vh, 128, lift), fw = fh * 9 / 16;
  box(g, fx, fy, fw, fh, lerp(3, 8, lift), CYAN, lift > 0.98 ? "rgba(13,15,21,.95)" : "rgba(12,30,36,.35)", 1.3);
  if (lift > 0.98) {
    subject(g, fx + fw / 2, fy + 44);
    captions(g, fx + fw / 2, fy + 92, (u - 0.62) / 0.3);
    voice(g, fx + fw / 2, fy + 112, t, 9);
  }
  text(g, "16:9 → 9:16", 105, 152, u > 0.62 ? FAINT : MUTED, 9, "center");
  g.globalAlpha = 1;
});

const videoB = (g, w, h, t) => fit(g, w, h, (g) => {
  const [u, fade] = loop(t, 7);
  g.globalAlpha = fade;
  // A long video as a strip of pieces; the LLM marks two of them.
  const n = 10, sx = 24, sw = 252, gap = 4, pw = (sw - gap * (n - 1)) / n, sy = 46, ph = 34;
  const picks = [2, 7];
  const marked = picks.filter((_, i) => u > 0.12 + i * 0.12).length;
  text(g, "long video", sx, 32, FAINT, 9);
  for (let i = 0; i < n; i++) {
    const p = picks.indexOf(i), on = p !== -1 && p < marked;
    const gone = on && u > 0.46;
    if (!gone) box(g, sx + i * (pw + gap), sy, pw, ph, 4, on ? CYAN : BLUE_DIM, on ? "rgba(12,30,36,.9)" : "rgba(17,22,36,.9)");
  }
  if (marked) text(g, "LLM picks", sx + sw, 32, CYAN, 9, "right");
  // The two pieces drop and join into one short clip.
  const drop = step(u, 0.46, 0.64);
  const cw = pw * 2 + gap, cx = 150 - cw / 2, cy = 112;
  if (u > 0.46) {
    picks.forEach((i, k) => {
      const x0 = sx + i * (pw + gap), x1 = cx + k * (pw + gap);
      box(g, lerp(x0, x1, drop), lerp(sy, cy, drop), pw, ph, 4, CYAN, "rgba(12,30,36,.9)");
    });
  }
  if (drop > 0.98) {
    box(g, cx - 5, cy - 5, cw + 10, ph + 10, 7, CYAN, null, 1.3);
    g.fillStyle = CYAN;
    g.beginPath();
    g.moveTo(150 - 5, cy + ph / 2 - 7);
    g.lineTo(150 - 5, cy + ph / 2 + 7);
    g.lineTo(150 + 7, cy + ph / 2);
    g.fill();
    text(g, "short clip", 150, cy + ph + 20, MUTED, 9, "center");
  }
  g.globalAlpha = 1;
});

const videoC = (g, w, h, t) => fit(g, w, h, (g) => {
  const [u, fade] = loop(t, 6);
  g.globalAlpha = fade;
  // Only the result: a vertical short that speaks, with karaoke captions.
  const fh = 140, fw = fh * 9 / 16, fx = 150 - fw / 2, fy = 18;
  const on = step(u, 0.02, 0.14);
  box(g, fx, fy, fw, fh, 10, CYAN, "rgba(13,15,21,.95)", 1.3);
  g.globalAlpha = fade * on;
  subject(g, 150, fy + 46);
  captions(g, 150, fy + 98, u, [[16], [22], [12]]);
  voice(g, 150, fy + 120, t, 11);
  g.globalAlpha = fade;
  text(g, "voiced · captioned", 150, fy + fh + 16, MUTED, 9, "center");
  g.globalAlpha = 1;
});

export const VARIANTS = {
  "ekstre-a": ekstreA,
  "ekstre-b": ekstreB,
  "ekstre-c": ekstreC,
  "video-a": videoA,
  "video-b": videoB,
  "video-c": videoC,
};

/** A small loop for the comparison page. */
export const mountVariant = (canvas, id) => {
  const draw = VARIANTS[id];
  const g = canvas.getContext("2d");
  const frame = (now) => {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(r.width * dpr)) {
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, r.width, r.height);
    draw(g, r.width, r.height, now / 1000);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
};

/** One frame at time t, for checks. */
export const drawVariantAt = (canvas, id, t) => {
  const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(r.width * dpr);
  canvas.height = Math.round(r.height * dpr);
  const g = canvas.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  VARIANTS[id](g, r.width, r.height, t);
};
