/*
 * Shared by variant D's pages: the floating bar, the copy
 * helper and the footer field. Needs data.js and field.js first.
 */
(() => {
  const S = window.SITE, I = window.ICONS;
  const ext = 'target="_blank" rel="noopener noreferrer"';

  /** home: path to the home page from this page ("" on the home page itself). */
  const mountBar = (home = "") => {
    const bar = document.getElementById("bar");
    bar.innerHTML = `
      <div class="bar-inner">
        <a class="nick" href="${home || "#top"}" aria-label="clar, home">clar</a>
        <nav class="bar-links" aria-label="Sections">
          <a href="${home}#work">Work</a>
          <a href="${home}#path">Path</a>
          <a href="${home}#learning">Learning</a>
        </nav>
        <details class="cv-menu">
          <summary>CV</summary>
          <div class="cv-pop">
            <a href="${S.cv.en}" target="_blank" rel="noopener">English <span class="mono">pdf</span></a>
            <a href="${S.cv.tr}" target="_blank" rel="noopener">Türkçe <span class="mono">pdf</span></a>
          </div>
        </details>
        <span class="sep" aria-hidden="true"></span>
        <div class="bar-icons">
          ${S.socials.map((s) => `<a href="${s.href}" ${ext} aria-label="${s.label}" title="${s.label}">${I[s.label]}</a>`).join("")}
          <a href="mailto:${S.email}" aria-label="Email" title="Email">${I.Email}</a>
        </div>
      </div>`;

    // Close the CV menu on an outside click, Escape, or after choosing a file.
    const menu = bar.querySelector(".cv-menu");
    document.addEventListener("click", (e) => { if (!menu.contains(e.target)) menu.open = false; });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => (menu.open = false)));
  };

  const copy = async (btn, text, done = "copied") => {
    try { await navigator.clipboard.writeText(text); } catch { return; }
    const old = btn.innerHTML;
    btn.textContent = done;
    setTimeout(() => (btn.innerHTML = old), 1400);
  };

  const mountFooter = () =>
    window.mountField(document.getElementById("field"), {
      palette: "vivid",
      dot: 2.6,
      word: "clar",
      wordFont: "600 {size}px 'Hanken Grotesk', system-ui, sans-serif",
    });

  const img = (p) => `../../public/projects/${p.img}`;
  const href = (p) => `project.html?id=${encodeURIComponent(p.id)}`;

  window.D = { ext, mountBar, copy, mountFooter, img, href };
})();
