/** Projects with an animated drawing in src/lib/emblems.js (the featured ones). */
const EMBLEMS = new Set([
  "burun-3d",
  "akilli-ekstre",
  "short-video",
  "lexis",
  "mcp-chat-gemini",
  "omarchy-focus",
  "pritingo",
  "stretch-buddies",
  "ceviribro",
]);

export const hasEmblem = (id: string) => EMBLEMS.has(id);
