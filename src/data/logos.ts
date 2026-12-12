/*
 * One line mark per project, drawn on a 24×24 grid so they read as a set.
 * Each says what the project does, not what it is built with:
 * a statement, a chat that connects out, a vertical video, a head in profile,
 * an open book, a timer, a printer, a translation glyph and a pixel buddy.
 *
 * Static, trusted markup: rendered with dangerouslySetInnerHTML by <Logo>.
 */

const line = (d: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export const LOGOS: Record<string, string> = {
  "akilli-ekstre": line('<path d="M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z"/><path d="M9 8h6M9 11.5h6M9 15h3.5"/>'),
  "mcp-chat-gemini": line('<path d="M4 5h16v11H9.5L4 20z"/><circle cx="8.6" cy="10.5" r="1.4"/><circle cx="15.4" cy="10.5" r="1.4"/><path d="M10 10.5h4"/>'),
  "short-video": line('<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M10.6 9.4v5.2l4.1-2.6z"/>'),
  "burun-3d": line('<path d="M15.2 3.5c-3.5 0-6.3 2.6-6.3 6.1 0 .9-.6 1.5-1.4 2.6l1.6.7v2.4c0 1.1.9 1.9 1.9 1.9h1.4v3.3"/><path d="M15.2 3.5c2.9 0 4.9 2.3 4.9 5.3 0 2.2-1 3.8-2.4 4.9v6.8"/>'),
  lexis: line('<path d="M3.5 5.5c3-1 5.8-.7 8.5 1 2.7-1.7 5.5-2 8.5-1v13c-3-1-5.8-.7-8.5 1-2.7-1.7-5.5-2-8.5-1z"/><path d="M12 6.5v13"/>'),
  "omarchy-focus": line('<circle cx="12" cy="13.5" r="7"/><path d="M12 13.5V9.6M10 3h4M12 3v3.5M18.2 6.8l1.3-1.3"/>'),
  pritingo: line('<path d="M7 9V3.5h10V9"/><rect x="3.5" y="9" width="17" height="8" rx="1.6"/><path d="M7 14h10v6.5H7z"/><path d="M17 12h.01"/>'),
  ceviribro: line('<path d="M4 6h8M8 4v2M5.6 6c.5 3 2.4 5.4 5 6.4M10.4 6c-.5 3-2.4 5.4-5 6.4"/><path d="M13 20.5 16.5 12l3.5 8.5M14.3 17.5h4.4"/>'),
  // Pixel art, to match the buddies themselves.
  "stretch-buddies":
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="10" y="3" width="4" height="4"/><rect x="6" y="3" width="2" height="5"/><rect x="16" y="3" width="2" height="5"/><rect x="6" y="8" width="12" height="2"/><rect x="10" y="10" width="4" height="5"/><rect x="8" y="15" width="2" height="6"/><rect x="14" y="15" width="2" height="6"/><rect x="10" y="15" width="4" height="2"/></svg>',
};

/** Every project with a mark also has an animated drawing in src/lib/emblems.js. */
export const hasEmblem = (id: string) => id in LOGOS;
