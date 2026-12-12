/*
 * Project emblems: one small looping animation per project, drawn on a 2D
 * canvas with a tiny perspective camera. Blue is the object, cyan is the part
 * the project is about:
 *   burun-3d        a point-cloud head; the cyan nose grows and shrinks, with its change in mm
 *   akilli-ekstre   code totals a statement into category bars; the LLM only picks an approved sentence
 *   mcp-chat-gemini a chat bubble sends cyan calls to a stack of documents and edits a line
 *   short-video     the LLM picks transcript lines; that clip becomes a voiced, captioned 9:16 short
 *   lexis           Gemini JSON fails the schema, retries, passes; the card flips and SM-2 schedules reviews
 *   omarchy-focus   a focus ring counts down, with the bar pill above it
 *   pritingo        a sheet leaves the printer, flips for its second side and feeds back
 *   ceviribro       "hello" in dots turns into "merhaba"
 *   stretch-buddies a pixel buddy stretches, arms in cyan
 * All emblems share one animation loop that only runs for emblems on screen,
 * and draw one still frame when the visitor prefers reduced motion.
 */
(() => {
  const BLUE = "#4d7dff";
  const BLUE_DIM = "rgba(77,125,255,.38)";
  const BLUE_FILL = "rgba(77,125,255,.10)";
  const CYAN = "#3fe2f2";
  const CYAN_FILL = "rgba(63,226,242,.16)";
  const MUTED = "rgba(236,236,238,.5)";
  const MONO = "'Fragment Mono', ui-monospace, monospace";
  const TAU = Math.PI * 2;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
  const lerp = (a, b, k) => a + (b - a) * k;

  /** Perspective camera: rotate about Y (yaw) then X (pitch); y is up, +z faces the viewer. */
  const camera = (unit, yaw, pitch, cx, cy) => {
    const cy_ = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    return (x, y, z) => {
      const X = x * cy_ + z * sy;
      let Z = -x * sy + z * cy_;
      const Y = y * cp - Z * sp;
      Z = y * sp + Z * cp;
      const f = 3.6 / (3.6 - Z);
      return [cx + X * f * unit, cy - Y * f * unit, Z];
    };
  };

  const trace = (g, pts, close = true) => {
    g.beginPath();
    pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
    if (close) g.closePath();
  };
  const stroke = (g, pts, color, width = 1.25, close = true) => {
    trace(g, pts, close);
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
  };
  const fill = (g, pts, color) => {
    trace(g, pts);
    g.fillStyle = color;
    g.fill();
  };
  const dot = (g, x, y, r, color) => {
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fillStyle = color;
    g.fill();
  };
  const text = (g, s, x, y, color, size = 11, align = "left") => {
    g.font = `${size}px ${MONO}`;
    g.fillStyle = color;
    g.textAlign = align;
    g.textBaseline = "middle";
    g.fillText(s, x, y);
  };
  const roundRect = (g, x, y, w, h, r) => {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  };

  /** Rectangle in a plane through (cx, cy, cz): "xy" stands up, "xz" lies flat. */
  const rect = (cam, cx, cy, cz, w, h, plane = "xy") => {
    const a = w / 2, b = h / 2;
    const c = plane === "xy"
      ? [[-a, -b, 0], [a, -b, 0], [a, b, 0], [-a, b, 0]]
      : [[-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, 0, b]];
    return c.map(([x, y, z]) => cam(cx + x, cy + y, cz + z));
  };

  /** Box from (x0,y0,z0) to (x1,y1,z1): returns its 8 projected corners. */
  const box = (cam, x0, y0, z0, x1, y1, z1) =>
    [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]].map((p) => cam(...p));
  const BOX_EDGES = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  const drawBox = (g, c, color, top, topColor) => {
    if (top) fill(g, [c[3], c[2], c[6], c[7]], topColor);
    g.beginPath();
    for (const [a, b] of BOX_EDGES) { g.moveTo(c[a][0], c[a][1]); g.lineTo(c[b][0], c[b][1]); }
    g.strokeStyle = color;
    g.lineWidth = 1.2;
    g.stroke();
  };

  // ---------------------------------------------------------------- burun-3d
  // A head built from a side profile: for each height, the face depth in front,
  // the skull depth behind and the half-width. Each slice is a half-ellipse in
  // front and one behind, sampled as points; the profile gives the forehead,
  // brow, lips and chin. The nose is its own cyan point cloud on top.
  const PROFILE = [
    // y      front  back   half-width
    [1.0, 0.0, 0.0, 0.0],
    [0.95, 0.24, 0.32, 0.3],
    [0.86, 0.44, 0.56, 0.48],
    [0.7, 0.62, 0.77, 0.62],
    [0.45, 0.72, 0.88, 0.69],
    [0.26, 0.76, 0.9, 0.7],
    [0.14, 0.67, 0.9, 0.7],
    [-0.04, 0.69, 0.86, 0.68],
    [-0.28, 0.72, 0.74, 0.62],
    [-0.4, 0.76, 0.6, 0.57],
    [-0.49, 0.7, 0.52, 0.54],
    [-0.58, 0.74, 0.45, 0.5],
    [-0.7, 0.66, 0.42, 0.45],
    [-0.8, 0.71, 0.4, 0.4],
    [-0.9, 0.58, 0.4, 0.34],
    [-0.97, 0.34, 0.39, 0.3],
    [-1.04, 0.26, 0.38, 0.28],
    [-1.45, 0.26, 0.38, 0.28],
  ];
  const profileAt = (y) => {
    for (let i = 1; i < PROFILE.length; i++) {
      const [y1, f1, b1, a1] = PROFILE[i];
      if (y >= y1) {
        const [y0, f0, b0, a0] = PROFILE[i - 1];
        const k = (y0 - y) / (y0 - y1);
        return [lerp(f0, f1, k), lerp(b0, b1, k), lerp(a0, a1, k)];
      }
    }
    return PROFILE[PROFILE.length - 1].slice(1);
  };

  // Points with a rough outward normal (nx, nz) so the far side can be dimmed.
  const HEAD = (() => {
    const pts = [];
    let row = 0;
    for (let y = 0.97; y > -1.42; y -= 0.034, row++) {
      const [f, b, a] = profileAt(y);
      const n = Math.max(6, Math.round(14 + 64 * a));
      for (let i = 0; i < n; i++) {
        const th = ((i + (row % 2) * 0.5) / n) * TAU;
        const s = Math.sin(th), c = Math.cos(th), d = c > 0 ? f : b;
        const nx = s / Math.max(a, 0.05), nz = c / Math.max(d, 0.05), nl = Math.hypot(nx, nz) || 1;
        pts.push([a * s, y, d * c, nx / nl, nz / nl, false]);
      }
    }
    // Ears: two rings on each side, a little behind the middle.
    for (const side of [-1, 1]) {
      for (const [ry, rz, k] of [[0.2, 0.12, 34], [0.12, 0.07, 22]]) {
        for (let i = 0; i < k; i++) {
          const th = (i / k) * TAU;
          const y = -0.06 + Math.sin(th) * ry, z = -0.1 + Math.cos(th) * rz;
          pts.push([side * (profileAt(y)[2] + 0.03), y, z, side, 0, false]);
        }
      }
    }
    return pts;
  })();

  // Nose cross-sections from the root (between the eyes) to the base.
  const ROOT = 0.15, TIP = -0.21, BASE = -0.31;
  const nosePoints = (L) => {
    const pts = [];
    for (let y = ROOT; y >= BASE; y -= 0.011) {
      const face = profileAt(y)[0];
      let p, w;
      if (y >= TIP) {
        const t = (ROOT - y) / (ROOT - TIP);
        p = 0.05 + L * Math.pow(t, 1.05);
        w = 0.07 + 0.13 * t * t;
      } else {
        const t = (TIP - y) / (TIP - BASE);
        p = (0.05 + L) * Math.cos((t * Math.PI) / 2); // rounded tip and underside
        w = 0.2 + 0.02 * t;
      }
      for (let u = -1; u <= 1.001; u += 0.0667) {
        const bulge = Math.pow(1 - u * u, 0.6);
        pts.push([u * w, y, face - 0.03 + p * bulge, u * 0.7, 1]);
      }
    }
    return pts;
  };

  const burun = (g, w, h, t) => {
    const unit = h * 0.33;
    const yaw = 1.32 + 0.32 * Math.sin(t * 0.55);
    const cam = camera(unit, yaw, 0.06, w * 0.46, h * 0.46);
    const sy = Math.sin(yaw), cy = Math.cos(yaw);
    const size = Math.max(1.5, unit / 44);
    const plot = (x, y, z, nx, nz, color, bright) => {
      const facing = -nx * sy + nz * cy;
      const [px, py, pz] = cam(x, y, z);
      const fade = y < -1.1 ? clamp((y + 1.42) / 0.32) : 1;
      g.globalAlpha = (facing > 0 ? bright * (0.35 + 0.65 * facing) : 0.07) * fade * (0.75 + 0.25 * clamp((pz + 1) / 2));
      g.fillStyle = color;
      g.fillRect(px - size / 2, py - size / 2, size, size);
    };
    for (const [x, y, z, nx, nz] of HEAD) plot(x, y, z, nx, nz, BLUE, 0.95);

    // The edited nose: grows and shrinks.
    const L = 0.16 + 0.26 * (0.5 + 0.5 * Math.sin(t * 1.4));
    for (const [x, y, z, nx, nz] of nosePoints(L)) plot(x, y, z, nx, nz, CYAN, 1);
    g.globalAlpha = 1;

    // How far the tip moved from the original, in millimetres.
    const tip = cam(0, TIP, profileAt(TIP)[0] + 0.05 + L);
    const dir = tip[0] >= cam(0, TIP, 0)[0] ? 1 : -1;
    dot(g, tip[0], tip[1], 2.6, CYAN);
    g.setLineDash([2, 3]);
    stroke(g, [tip, [tip[0] + 26 * dir, tip[1] + 18]], CYAN, 1, false);
    g.setLineDash([]);
    const mm = (L - 0.29) * 22;
    text(g, `${mm >= 0 ? "+" : "−"}${Math.abs(mm).toFixed(1)} mm`, tip[0] + 30 * dir, tip[1] + 18, CYAN, 11, dir > 0 ? "left" : "right");
  };

  // ----------------------------------------------------------- akilli-ekstre
  // These three tell a small story with labels, so they are drawn flat in a
  // 300×188 design box that is scaled to fit the canvas.
  const fit = (g, w, h, draw) => {
    const s = Math.min(w / 300, h / 188);
    g.save();
    g.translate((w - 300 * s) / 2, (h - 188 * s) / 2);
    g.scale(s, s);
    draw(g);
    g.restore();
  };
  const panel = (g, x, y, w, h, r, line, bg = "rgba(13,15,21,.92)", lw = 1) => {
    roundRect(g, x, y, w, h, r);
    if (bg) { g.fillStyle = bg; g.fill(); }
    if (line) { g.strokeStyle = line; g.lineWidth = lw; g.stroke(); }
  };
  const bar = (g, x, y, w, color, h = 3) => { g.fillStyle = color; g.fillRect(x, y, w, h); };

  // Statement rows: [category, amount]. Code adds them up; the LLM only picks words.
  const ROWS = [[0, 18], [1, 30], [2, 12], [0, 22], [1, 16], [2, 26], [0, 10]];
  const CATS = ["food", "bills", "fun"];
  const ekstre = (g, w, h, t) => fit(g, w, h, (g) => {
    const T = 7, u = (t % T) / T, fade = 1 - clamp((u - 0.95) / 0.05);
    g.globalAlpha = fade;
    text(g, "statement", 14, 14, MUTED, 9.5);
    text(g, "totals · code", 108, 14, MUTED, 9.5);
    text(g, "words · LLM", 204, 14, MUTED, 9.5);

    // 1. The statement, read row by row.
    panel(g, 14, 24, 76, 134, 5, BLUE_DIM);
    const read = clamp(u / 0.5) * ROWS.length;
    const done = Math.floor(read);
    const sums = [0, 0, 0];
    ROWS.forEach(([c, a], i) => {
      const y = 38 + i * 17;
      const active = i === done && u < 0.5;
      bar(g, 22, y, 30, i < done || active ? BLUE : BLUE_DIM, 3);
      bar(g, 66, y, 14, i < done ? CYAN : BLUE_DIM, 3);
      if (i < done) sums[c] += a;
    });

    // 2. Code sums each category; the bar grows and shows its total.
    const bx = [110, 140, 170], base = 150, scale = 1.35;
    if (done < ROWS.length && u < 0.5) {
      const [c] = ROWS[done], k = ease(read - done);
      const y0 = 38 + done * 17 + 1, x1 = bx[c] + 8, y1 = base - sums[c] * scale - 4;
      dot(g, lerp(84, x1, k), lerp(y0, y1, k), 2.4, CYAN);
    }
    sums.forEach((v, i) => {
      const hgt = v * scale;
      g.fillStyle = BLUE_FILL;
      g.fillRect(bx[i], base - hgt, 16, hgt);
      g.strokeStyle = BLUE;
      g.lineWidth = 1;
      g.strokeRect(bx[i] + 0.5, base - hgt + 0.5, 15, hgt);
      text(g, String(v), bx[i] + 8, base - hgt - 8, "#ececee", 9.5, "center");
      text(g, CATS[i], bx[i] + 8, base + 10, MUTED, 8, "center");
    });
    stroke(g, [[104, base + 0.5], [192, base + 0.5]], BLUE_DIM, 1, false);

    // 3. The LLM picks one of three approved sentences; the number comes from code.
    const pick = 1, scan = clamp((u - 0.52) / 0.2), chosen = u > 0.74;
    const at = chosen ? pick : Math.min(2, Math.floor(scan * 3.2));
    for (let i = 0; i < 3; i++) {
      const y = 30 + i * 36, on = chosen && i === pick, hover = !chosen && u > 0.52 && i === at;
      panel(g, 202, y, 86, 28, 6, on ? CYAN : hover ? BLUE : BLUE_DIM, on ? "rgba(12,30,36,.95)" : undefined);
      bar(g, 210, y + 9, [52, 44, 58][i], on ? CYAN : MUTED, 2.5);
      bar(g, 210, y + 17, [30, 38, 26][i], on ? CYAN : BLUE_DIM, 2.5);
      // Slot where code drops the number in.
      panel(g, 262, y + 13, 18, 9, 2, on ? CYAN : BLUE_DIM, null);
      if (on) text(g, String(sums[1] || 46), 271, y + 18, CYAN, 8, "center");
    }
    if (chosen) {
      g.setLineDash([2, 3]);
      stroke(g, [[148, base - sums[1] * scale - 14], [148, 88], [262, 88]], CYAN, 1, false);
      g.setLineDash([]);
      text(g, "✓", 292, 80, CYAN, 11, "right");
    }
    text(g, "numbers from code · words from the LLM", 290, 178, chosen ? CYAN : MUTED, 9, "right");
    g.globalAlpha = 1;
  });

  // --------------------------------------------------------- mcp-chat-gemini
  const mcp = (g, w, h, t) => {
    const unit = Math.min(w, h) * 0.34;
    const cam = camera(unit, 0.32 * Math.sin(t * 0.45), 0.22, w * 0.5, h * 0.5);

    // Chat bubble.
    const bub = rect(cam, -1.05, 0.12, 0, 0.92, 0.62);
    fill(g, bub, BLUE_FILL);
    stroke(g, bub, BLUE);
    stroke(g, [cam(-1.32, -0.19, 0), cam(-1.42, -0.42, 0), cam(-1.12, -0.19, 0)], BLUE, 1.25, false);
    stroke(g, [cam(-1.38, 0.24, 0), cam(-0.8, 0.24, 0)], BLUE, 2, false);
    stroke(g, [cam(-1.38, 0.04, 0), cam(-0.95, 0.04, 0)], BLUE_DIM, 2, false);

    // Documents, back to front; the front one has the line being edited.
    const edit = Math.floor(t * 0.8) % 3;
    for (let s = 2; s >= 0; s--) {
      const x = 1.02 + s * 0.09, y = 0.1 + s * 0.09, z = -s * 0.18;
      const sheet = rect(cam, x, y, z, 0.64, 0.84);
      fill(g, sheet, "rgba(13,14,18,.95)");
      stroke(g, sheet, s ? BLUE_DIM : BLUE);
      if (!s) for (let l = 0; l < 3; l++) {
        const ly = y + 0.24 - l * 0.2, len = [0.44, 0.36, 0.4][l];
        stroke(g, [cam(x - 0.22, ly, z), cam(x - 0.22 + len, ly, z)], l === edit ? CYAN : BLUE_DIM, 2, false);
      }
    }

    // MCP link with calls going out and results coming back.
    const a = cam(-0.56, 0.12, 0), b = cam(0.66, 0.12, 0);
    g.setLineDash([3, 4]);
    stroke(g, [a, b], BLUE_DIM, 1, false);
    g.setLineDash([]);
    text(g, "mcp", (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 12, MUTED, 10, "center");
    for (let k = 0; k < 3; k++) {
      const p = (t * 0.42 + k / 3) % 1;
      const out = p < 0.5;
      const q = out ? ease(p * 2) : ease((p - 0.5) * 2);
      const x = out ? lerp(a[0], b[0], q) : lerp(b[0], a[0], q);
      const y = out ? lerp(a[1], b[1], q) : lerp(b[1], a[1], q);
      dot(g, x, y, out ? 3 : 2.2, out ? CYAN : BLUE);
    }
  };

  // ------------------------------------------------------------- short-video
  const SCRIPT = [44, 70, 58, 66, 40];
  const video = (g, w, h, t) => fit(g, w, h, (g) => {
    const T = 7.5, u = (t % T) / T, fade = 1 - clamp((u - 0.95) / 0.05);
    g.globalAlpha = fade;
    text(g, "long video", 14, 14, MUTED, 9.5);
    text(g, "9:16 short", 196, 14, MUTED, 9.5);

    // Long 16:9 video with its playhead.
    panel(g, 14, 24, 112, 63, 5, BLUE_DIM, "rgba(17,22,36,.95)");
    fill(g, [[64, 46], [64, 64], [79, 55]], BLUE);
    bar(g, 14, 95, 112, BLUE_DIM, 4);
    const ph = 14 + 112 * ((u * 1.7) % 1);
    bar(g, ph - 1, 92, 2, "#ececee", 10);

    // Transcript: the LLM reads it and keeps two lines.
    text(g, "transcript", 14, 112, MUTED, 8.5);
    const scan = clamp(u / 0.32) * SCRIPT.length;
    SCRIPT.forEach((len, i) => {
      const y = 122 + i * 11, picked = (i === 1 || i === 2) && scan > i + 0.6;
      if (Math.floor(scan) === i && u < 0.32) panel(g, 11, y - 4, len + 8, 9, 2, null, "rgba(77,125,255,.22)");
      bar(g, 14, y, len, picked ? CYAN : BLUE_DIM, 2.5);
    });
    if (scan > 2.6) text(g, "← LLM picks", 92, 138, CYAN, 9);

    // The matching stretch of the video turns cyan and moves into the vertical frame.
    const seg = [40, 30];
    if (scan > 2.6) bar(g, 14 + seg[0], 95, seg[1], CYAN, 4);
    const fly = ease(clamp((u - 0.36) / 0.16));
    const fx = 196, fy = 26, fw = 76, fh = 135;
    if (u > 0.36 && u < 0.53) {
      const x = lerp(14 + seg[0], fx, fly), y = lerp(95, fy, fly);
      panel(g, x, y, lerp(seg[1], fw, fly), lerp(4, fh, fly), 4, CYAN, "rgba(12,30,36,.6)");
    }
    stroke(g, [[134, 70], [182, 70]], BLUE_DIM, 1, false);
    fill(g, [[182, 66], [188, 70], [182, 74]], BLUE_DIM);

    // The short: a subject, a voice waveform and karaoke captions.
    const live = u >= 0.53;
    panel(g, fx, fy, fw, fh, 8, live ? CYAN : BLUE_DIM, "rgba(13,15,21,.95)", live ? 1.3 : 1);
    if (live) {
      const k = (u - 0.53) / 0.42;
      dot(g, fx + fw / 2, fy + 44, 13, "rgba(77,125,255,.35)");
      g.fillStyle = "rgba(77,125,255,.35)";
      g.beginPath();
      g.ellipse(fx + fw / 2, fy + 80, 22, 14, 0, Math.PI, 0);
      g.fill();
      // Captions: the word being spoken lights up.
      const words = [[16, 14], [32, 18], [52, 12]], now = Math.floor(k * 9) % 3;
      words.forEach(([x, len], i) => bar(g, fx + x - 6, fy + 96, len, i === now ? CYAN : "#ececee", 4));
      // Voice.
      for (let i = 0; i < 12; i++) {
        const a = 2 + Math.abs(Math.sin(t * 9 + i * 1.7)) * 7;
        bar(g, fx + 12 + i * 4.5, fy + 118 - a / 2, 2, BLUE, a);
      }
      text(g, "voiced · captioned", fx + fw / 2, fy + fh + 12, CYAN, 8.5, "center");
    }
    g.globalAlpha = 1;
  });

  // ------------------------------------------------------------------- lexis
  const BAD = ['{ "word": "insight",', '  "meaning": "a clear'];
  const GOOD = ['{ "word": "insight",', '  "meaning": "a clear', '   understanding",', '  "example": "…" }'];
  const typed = (lines, k) => {
    const total = lines.reduce((n, l) => n + l.length, 0);
    let left = Math.floor(total * k);
    return lines.map((l) => { const s = l.slice(0, Math.max(0, left)); left -= l.length; return s; });
  };
  const lexis = (g, w, h, t) => fit(g, w, h, (g) => {
    const T = 8, u = (t % T) / T, fade = 1 - clamp((u - 0.95) / 0.05);
    g.globalAlpha = fade;
    text(g, "Gemini → JSON", 14, 14, MUTED, 9.5);
    text(g, "flashcard", 176, 14, MUTED, 9.5);

    // 1. First answer breaks the schema and is retried; the second one passes.
    panel(g, 12, 24, 150, 86, 6, BLUE_DIM, "rgba(13,15,21,.95)");
    const retry = u < 0.2;
    const lines = retry ? typed(BAD, clamp(u / 0.12)) : typed(GOOD, clamp((u - 0.2) / 0.22));
    lines.forEach((l, i) => text(g, l, 20, 38 + i * 14, retry ? MUTED : i === 0 ? "#ececee" : BLUE, 9));
    if (u > 0.12 && u < 0.2) text(g, "✗ schema · retry", 20, 122, MUTED, 9);
    const ok = u >= 0.42;
    if (ok) {
      panel(g, 12, 116, 108, 17, 5, CYAN, "rgba(12,30,36,.95)");
      text(g, "✓ Pydantic schema", 66, 125, CYAN, 8.5, "center");
    }

    // 2. The checked entry becomes a card that flips word → meaning.
    const flip = ease(clamp((u - 0.48) / 0.12));
    const sx = Math.abs(Math.cos(flip * Math.PI)), back = flip > 0.5;
    const cx = 232, cy = 60, cw = 108, ch = 66;
    if (ok) {
      g.save();
      g.translate(cx, cy);
      g.scale(Math.max(0.02, sx), 1);
      panel(g, -cw / 2, -ch / 2, cw, ch, 7, back ? CYAN : BLUE, back ? "rgba(12,30,36,.95)" : "rgba(20,22,30,.95)", 1.3);
      if (!back) text(g, "insight", 0, 0, "#ececee", 13, "center");
      else { bar(g, -38, -10, 76, CYAN); bar(g, -38, -2, 60, CYAN); bar(g, -38, 6, 68, BLUE_DIM); }
      g.restore();
    } else {
      panel(g, cx - cw / 2, cy - ch / 2, cw, ch, 7, BLUE_DIM, null);
      g.setLineDash([]);
    }

    // 3. SM-2 schedules the next reviews further and further apart.
    const days = ["1d", "6d", "15d", "38d"];
    text(g, "next reviews · SM-2", 176, 110, MUTED, 9);
    days.forEach((d, i) => {
      const lit = u > 0.64 + i * 0.07, x = 178 + i * 28;
      panel(g, x, 120, 24, 16, 4, lit ? CYAN : BLUE_DIM, lit ? "rgba(12,30,36,.95)" : null);
      text(g, d, x + 12, 128.5, lit ? CYAN : MUTED, 8.5, "center");
    });
    text(g, "local-first · SQLite", 290, 178, MUTED, 9, "right");
    g.globalAlpha = 1;
  });

  // ----------------------------------------------------------- omarchy-focus
  const focus = (g, w, h, t) => {
    const T = 9, f = 1 - (t % T) / T;
    const secs = Math.round(f * 25 * 60);
    const clock = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;

    // The bar pill.
    const pw = 96, ph = 22, px = w / 2 - pw / 2, py = h * 0.08;
    roundRect(g, px, py, pw, ph, 11);
    g.fillStyle = "rgba(20,22,30,.95)";
    g.fill();
    g.strokeStyle = BLUE_DIM;
    g.lineWidth = 1;
    g.stroke();
    dot(g, px + 13, py + ph / 2, 3.2, CYAN);
    text(g, clock, px + 24, py + ph / 2 + 0.5, "#ececee", 11);

    const unit = Math.min(w, h) * 0.3;
    const cam = camera(unit, 0.35 * Math.sin(t * 0.5), 0.32, w * 0.5, h * 0.6);
    const ring = (r0, a0, a1) => {
      const pts = [];
      for (let i = 0; i <= 64; i++) {
        const a = lerp(a0, a1, i / 64);
        pts.push(cam(Math.cos(a) * r0, Math.sin(a) * r0, 0));
      }
      return pts;
    };
    stroke(g, ring(1, 0, TAU), BLUE_DIM, 2, false);
    g.beginPath();
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * TAU, r1 = i % 5 ? 1.12 : 1.2;
      const p = cam(Math.cos(a) * 1.07, Math.sin(a) * 1.07, 0), q = cam(Math.cos(a) * r1, Math.sin(a) * r1, 0);
      g.moveTo(p[0], p[1]);
      g.lineTo(q[0], q[1]);
    }
    g.strokeStyle = BLUE_DIM;
    g.lineWidth = 1;
    g.stroke();
    const arc = ring(1, Math.PI / 2, Math.PI / 2 - TAU * f);
    g.lineCap = "round";
    stroke(g, arc, CYAN, 3, false);
    g.lineCap = "butt";
    const end = arc[arc.length - 1];
    dot(g, end[0], end[1], 3.6, CYAN);
    const c = cam(0, 0, 0);
    text(g, clock, c[0], c[1], "#ececee", 18, "center");
    text(g, "focus", c[0], c[1] + 18, MUTED, 10, "center");
  };

  // ---------------------------------------------------------------- pritingo
  const printer = (g, w, h, t) => {
    const unit = Math.min(w, h) * 0.3;
    const cam = camera(unit, 0.55 + 0.15 * Math.sin(t * 0.4), 0.3, w * 0.5, h * 0.68);
    const T = 3.6, u = (t % T) / T;

    // Sheet: leaves the slot, flips over for the second side, feeds back in.
    const out = ease(clamp(u / 0.3)), flip = ease(clamp((u - 0.36) / 0.3)), back = ease(clamp((u - 0.74) / 0.22));
    const len = 0.95 * (out - back);
    const phi = flip * Math.PI;
    const base = 0.05, cy = base + len / 2;
    const P = (x, v) => {
      const d = v - len / 2;
      return cam(x, cy + d * Math.cos(phi), d * Math.sin(phi) * 0.9);
    };
    const drawSheet = () => {
      if (len <= 0.01) return;
      const pts = [P(-0.42, 0), P(0.42, 0), P(0.42, len), P(-0.42, len)];
      const second = Math.cos(phi) < 0;
      fill(g, pts, second ? "rgba(12,26,32,.95)" : "rgba(20,22,30,.95)");
      stroke(g, pts, second ? CYAN : BLUE, 1.3);
      for (let l = 1; l <= 4; l++) {
        const v = len - l * 0.17;
        if (v < 0.06) break;
        stroke(g, [P(-0.3, v), P(l === 4 ? 0.05 : 0.3, v)], second ? CYAN : BLUE_DIM, 1.6, false);
      }
    };

    // Printer body, then the sheet on top of it.
    const body = box(cam, -0.75, -0.42, -0.45, 0.75, base, 0.45);
    drawBox(g, body, BLUE, true, BLUE_FILL);
    stroke(g, [cam(-0.5, base, 0), cam(0.5, base, 0)], CYAN, 2, false);
    const tray = rect(cam, 0, -0.18, 0.62, 0.9, 0.34, "xz");
    stroke(g, tray, BLUE_DIM, 1);
    drawSheet();
    const label = flip > 0.5 ? "side 2" : "side 1";
    const lp = cam(0.82, base + 0.55, 0);
    text(g, label, lp[0] + 8, lp[1], flip > 0.5 ? CYAN : MUTED, 10);
  };

  // --------------------------------------------------------------- ceviribro
  const morphCache = new Map();
  const sample = (word, w, h, size) => {
    const c = document.createElement("canvas");
    c.width = Math.ceil(w);
    c.height = Math.ceil(h);
    const g = c.getContext("2d");
    g.font = `600 ${size}px 'Hanken Grotesk', system-ui, sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(word, w / 2, h / 2);
    const d = g.getImageData(0, 0, c.width, c.height).data, pts = [], step = 3;
    for (let y = 0; y < c.height; y += step) for (let x = 0; x < c.width; x += step) if (d[(y * c.width + x) * 4 + 3] > 128) pts.push([x, y]);
    return pts;
  };
  const ceviri = (g, w, h, t) => {
    const key = `${Math.round(w)}x${Math.round(h)}`;
    let m = morphCache.get(key);
    if (!m) {
      const size = Math.min(h * 0.34, w * 0.16);
      const a = sample("hello", w, h, size), b = sample("merhaba", w, h, size);
      const n = Math.max(a.length, b.length);
      const pad = (arr) => { const out = arr.slice(); for (let i = 0; out.length < n; i++) out.push(arr[(i * 7) % arr.length]); return out.sort((p, q) => p[0] - q[0]); };
      m = { a: pad(a), b: pad(b), n, lift: Array.from({ length: n }, (_, i) => Math.sin(i * 12.9898) * 0.5 + 0.5) };
      if (a.length && b.length) morphCache.set(key, m);
    }
    if (!m.n) return;
    const T = 4.4, u = (t % T) / T;
    const k = u < 0.3 ? 0 : u < 0.5 ? ease((u - 0.3) / 0.2) : u < 0.8 ? 1 : 1 - ease((u - 0.8) / 0.2);
    const arc = Math.sin(k * Math.PI);
    for (let i = 0; i < m.n; i++) {
      const [ax, ay] = m.a[i], [bx, by] = m.b[i];
      const x = lerp(ax, bx, k), y = lerp(ay, by, k) - arc * m.lift[i] * h * 0.12;
      g.fillStyle = k > 0.5 ? CYAN : BLUE;
      g.globalAlpha = 0.55 + 0.45 * Math.abs(k - 0.5) * 2;
      g.fillRect(x - 1.1, y - 1.1, 2.2, 2.2);
    }
    g.globalAlpha = 1;
    text(g, "en", w * 0.08, h * 0.14, k < 0.5 ? BLUE : MUTED, 11);
    text(g, "→", w * 0.08 + 22, h * 0.14, MUTED, 11);
    text(g, "tr", w * 0.08 + 40, h * 0.14, k >= 0.5 ? CYAN : MUTED, 11);
  };

  // --------------------------------------------------------- stretch-buddies
  const pose = (arms, lean) => {
    const px = [];
    const add = (x0, x1, y0, y1, arm = false) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) px.push([x, y, arm]); };
    add(6, 9, 1, 4); // head
    add(7, 8, 5, 5); // neck
    add(5, 10, 6, 10); // torso
    add(5, 6, 11, 16); // legs
    add(9, 10, 11, 16);
    if (arms === "up") { add(3, 4, 0, 6, true); add(11, 12, 0, 6, true); }
    else { add(3, 4, 6, 11, true); add(11, 12, 6, 11, true); }
    const shift = (y) => (y <= 10 ? Math.round((10 - y) * lean) : 0);
    const out = px.map(([x, y, arm]) => [x + shift(y), y, arm]);
    out.eyes = 7 + shift(2);
    return out;
  };
  const POSES = [pose("down", 0), pose("up", 0), pose("up", -0.32), pose("up", 0), pose("up", 0.32)];
  const stretch = (g, w, h, t) => {
    const i = Math.floor(t / 0.75) % POSES.length;
    const cell = Math.floor(Math.min(w / 26, h / 21));
    const ox = Math.round(w / 2 - 8 * cell), oy = Math.round(h * 0.5 - 9 * cell);
    for (const [x, y, arm] of POSES[i]) {
      g.fillStyle = arm ? CYAN : BLUE;
      g.fillRect(ox + x * cell + 1, oy + y * cell + 1, cell - 2, cell - 2);
    }
    // Eyes: two dark squares in the head's middle columns.
    g.fillStyle = "#0d0f14";
    const eye = Math.max(2, Math.round(cell * 0.45));
    for (const ex of [POSES[i].eyes, POSES[i].eyes + 1])
      g.fillRect(ox + ex * cell + (cell - eye) / 2, oy + 2 * cell + (cell - eye) / 2, eye, eye);
    stroke(g, [[ox - cell * 2, oy + 17 * cell + 2], [ox + cell * 18, oy + 17 * cell + 2]], BLUE_DIM, 1, false);
    const tip = ["ready", "reach up", "lean left", "reach up", "lean right"][i];
    text(g, tip, w / 2, oy + 19 * cell, i ? CYAN : MUTED, 11, "center");
  };

  const DRAW = {
    "burun-3d": burun,
    "akilli-ekstre": ekstre,
    "mcp-chat-gemini": mcp,
    "short-video": video,
    lexis,
    "omarchy-focus": focus,
    pritingo: printer,
    ceviribro: ceviri,
    "stretch-buddies": stretch,
  };

  // One loop for every emblem on screen.
  const live = new Set();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let raf = 0;
  const paint = (e, t) => {
    const { g, w, h, dpr } = e;
    if (!w || !h) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    e.draw(g, w, h, t);
  };
  const frame = (now) => {
    raf = 0;
    const t = now / 1000;
    for (const e of live) paint(e, t + e.offset);
    if (live.size && !reduce.matches) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf && !reduce.matches) raf = requestAnimationFrame(frame); };

  const seen = new IntersectionObserver((entries) => {
    for (const en of entries) {
      const e = en.target.__emblem;
      if (en.isIntersecting) { live.add(e); paint(e, 2.4 + e.offset); wake(); }
      else live.delete(e);
    }
  });
  const sized = new ResizeObserver((entries) => {
    for (const en of entries) {
      const e = en.target.__emblem;
      e.w = en.contentRect.width;
      e.h = en.contentRect.height;
      e.dpr = Math.min(devicePixelRatio || 1, 2);
      e.canvas.width = Math.round(e.w * e.dpr);
      e.canvas.height = Math.round(e.h * e.dpr);
      paint(e, 2.4 + e.offset);
    }
  });

  /** Draw one emblem at a given time, for stills and checks. */
  window.drawEmblemAt = (canvas, id, t) => {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    paint({ g: canvas.getContext("2d"), draw: DRAW[id], w: r.width, h: r.height, dpr }, t);
  };

  window.mountEmblem = (canvas, id, offset = 0) => {
    const draw = DRAW[id];
    if (!draw) return;
    const e = { canvas, g: canvas.getContext("2d"), draw, w: 0, h: 0, dpr: 1, offset };
    canvas.__emblem = e;
    sized.observe(canvas);
    seen.observe(canvas);
  };
  // Text-based emblems need the web fonts.
  if (document.fonts) document.fonts.ready.then(() => { morphCache.clear(); for (const e of live) paint(e, 2.4 + e.offset); });
})();
