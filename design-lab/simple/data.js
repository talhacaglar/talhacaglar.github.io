/*
 * Real content copied from src/data/*.ts so the three simple variants render
 * the same copy. Images are served from ../../public/.
 */
window.SITE = {
  name: "Talha Çağlar",
  lead:
    "I'm a final-year computer engineering student who loves building apps, tools and projects with AI, and I'm always open to learning something new.",
  status: "Open to AI engineering internships and junior roles.",
  location: "Bursa, Türkiye",
  email: "talhacaglarr@proton.me",
  cv: { en: "../../public/resume/Talha-Caglar-CV-EN.pdf", tr: "../../public/resume/Talha-Caglar-CV.pdf" },
  socials: [
    { label: "GitHub", handle: "@talhacaglar", href: "https://github.com/talhacaglar" },
    { label: "LinkedIn", handle: "talhacaglarr", href: "https://www.linkedin.com/in/talhacaglarr/" },
    { label: "Telegram", handle: "@Cgllar", href: "https://t.me/Cgllar" },
  ],
  projects: [
    // Strongest first: the hackathon build and the AI pipelines, the other AI work, then Linux tools.
    { id: "burun-3d", desc: "Built with a 4-person team at the 24-hour Marmara Region AI Hackathon: a textured 3D head from phone photos, with the nose edited in millimetres and degrees. I wrote the multi-view FLAME fit and camera alignment. Demo head: Lee Perry-Smith scan, CC BY 3.0.", alt: "Before and after views of a reconstructed 3D head with a reduced nose, profile measurement lines and an anthropometric table", name: "3D Nose Simulation", short: "Textured 3D head from phone photos, nose edited in millimetres. 24h hackathon.", stack: ["PyTorch", "FLAME", "three.js"], url: "https://github.com/talhacaglar/Marmara-Bolgesi-Hackathon", img: "burun-3d.webp" },
    { id: "akilli-ekstre", desc: "Bank statement analyzer. Calculations stay in deterministic code, and an optional LLM explains them by choosing from approved copy, so it writes no numbers or free text.", alt: "Concept prototype of Akıllı Ekstre showing Turkish monthly spending summaries, a category spending comparison chart, and a validated explanation panel", visual: "concept", name: "Akıllı Ekstre", short: "Bank statement analyzer with an LLM that can't write numbers.", stack: ["Python", "FastAPI", "Pydantic", "OpenAI API"], tag: "private repo", img: "akilli-ekstre-concept.webp" },
    { id: "short-video", desc: "Turns a topic into a voiced, captioned vertical video, and a long video into short clips an LLM selects from the transcript. Four providers sit behind one layer.", alt: "Concept prototype of a review app for Short Video Automation: a vertical video preview with karaoke captions, a transcript with LLM-selected clips and an approval step", visual: "concept", name: "Short Video Automation", short: "Topic to voiced, captioned vertical video; long video to LLM-picked clips.", stack: ["Python", "Gemini", "Claude", "FFmpeg"], tag: "private repo", img: "short-video-concept.webp" },
    { id: "lexis", desc: "Local-first dictionary app with SM-2 spaced repetition. Optional Gemini assistance returns JSON against a Pydantic schema, with backoff retries.", alt: "Lexis vocabulary library with search, filters and nine sample words", aur: "lexis-git", name: "Lexis", short: "Local-first dictionary with SM-2 spaced repetition and schema-checked Gemini help.", stack: ["Python", "PyQt6", "Gemini"], url: "https://github.com/talhacaglar/Lexis", tag: "AUR", img: "lexis.webp" },
    { id: "mcp-chat-gemini", desc: "A terminal chat app that lets Gemini read and edit sample documents through an MCP server. Adapted from Claude Academy's API course project.", alt: "Terminal demo of Gemini answering questions about sample documents and handling a missing file", name: "MCP Chat for Gemini", short: "Terminal chat where Gemini reads and edits documents through MCP.", stack: ["Python", "Gemini API", "MCP"], tag: "learning project", img: "mcp-chat-gemini.webp" },
    { id: "omarchy-focus", desc: "Pomodoro timer, task queue and site blocker that live in the Omarchy bar. Click the pill for focus, tasks, sites and stats; a CLI shares the same SQLite database.", alt: "Omarchy Focus bar panel during a session, with a countdown, session controls and a queue of sample tasks", aur: "omarchy-focus", name: "Omarchy Focus", short: "Pomodoro, task queue and site blocker living in the Omarchy bar.", stack: ["Python", "QML", "SQLite"], url: "https://github.com/talhacaglar/omarchy-focus", tag: "AUR", img: "omarchy-focus.webp" },
    { id: "pritingo", desc: "Print on Canon PIXMA E400-series printers from Linux: one page per job so nothing gets dropped, with guided two-sided printing, many files as one document and a preview of each sheet.", alt: "Pritingo planning a five-page document onto three two-sided sheets", aur: "pritingo", name: "Pritingo", short: "Reliable printing on Canon PIXMA E400-series printers from Linux.", stack: ["C++", "Qt", "QML"], url: "https://github.com/talhacaglar/pritingo", tag: "AUR", img: "pritingo.webp" },
    { id: "stretch-buddies", desc: "Stardew-style stretch breaks for Omarchy. Twelve pixel-art buddies take turns popping up every 20 minutes to lead a one-minute desk stretch, in eight languages.", alt: "Stretch Buddies dialog with pixel-art characters leading a seated twist stretch", name: "Stretch Buddies", short: "Pixel-art buddies lead a one-minute desk stretch every 20 minutes.", stack: ["QML"], url: "https://github.com/talhacaglar/stretch-buddies", img: "stretch-buddies.webp" },
    { id: "ceviribro", desc: "Keyboard-first terminal translator powered by DeepL.", alt: "ceviribro translating an English sentence into Turkish in the terminal", aur: "ceviribro", name: "ceviribro", short: "Keyboard-first terminal translator powered by DeepL.", stack: ["Python", "Textual"], url: "https://github.com/talhacaglar/ceviribro", tag: "AUR", img: "ceviribro.webp" },
  ],
  projectCount: 17,
  roles: [
    { company: "PTT KULE A.Ş.", role: "IT Intern · Çamlıca Tower, İstanbul", date: "2026.08 – 09" },
    { company: "İşbir Sentetik Dokuma", role: "IT Intern · Balıkesir", date: "2026.07 – 08" },
    { company: "EMA Security LTD", role: "Cyber Security Intern (Red Team) · Remote", date: "2025.10 – 2026.03" },
    { company: "Sakarya University of Applied Sciences", role: "B.Sc. Computer Engineering, 4th year", date: "2023 – 2027" },
  ],
  learning: [
    { title: "Build and Modernize Applications With Generative AI", provider: "Google Cloud", status: "now", href: "https://www.skills.google/paths/1282" },
    { title: "Machine Learning with Python", provider: "IBM · Coursera", status: "next", href: "https://www.coursera.org/learn/machine-learning-with-python?specialization=ai-engineer" },
  ],
  certs: [
    { name: "Claude Code in Action", by: "Claude Academy", date: "2026.11", href: "https://academy.claude.com/verify/73205977afc1ecb35be4f453e96d0dcb" },
    { name: "Introduction to Model Context Protocol", by: "Claude Academy", date: "2026.11", href: "https://academy.claude.com/verify/4ce2f86204ad203049617a583bbaa610" },
    { name: "Building with the Claude API", by: "Claude Academy", date: "2026.11", href: "https://academy.claude.com/verify/0eb94a29031810ca89a439666dd7465b" },
    { name: "Türkiye Siber Vatan Program 2026", by: "Participation", date: "2026.03" },
    { name: "CWSE, Certified Web Security Expert", by: "Hackviser", date: "2026.02" },
    { name: "CAPT, Certified Associate Penetration Tester", by: "Hackviser", date: "2025.10" },
    { name: "Networking Basics", by: "Cisco Networking Academy", date: "2025.08" },
    { name: "Deep Learning for Image Processing", by: "Dijital Genç", date: "2024.10" },
    { name: "Machine Learning", by: "Dijital Genç", date: "2024.10" },
    { name: "TEKNOFEST 2024 Robolig, Finalist", by: "Team AllSpark", date: "2024.10" },
  ],
};

window.ICONS = {
  GitHub:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z"/></svg>',
  LinkedIn:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
  Telegram:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm4.91 7.22c.1 0 .32.02.47.14.1.08.16.2.17.33.02.09.04.3.02.47-.18 1.9-.96 6.5-1.36 8.63-.17.9-.5 1.2-.82 1.23-.7.06-1.23-.46-1.9-.9-1.06-.7-1.65-1.13-2.68-1.8-1.18-.78-.42-1.21.26-1.91.18-.19 3.25-2.98 3.3-3.23.01-.03.02-.15-.05-.21-.07-.06-.18-.04-.25-.03-.1.03-1.8 1.14-5.06 3.35-.48.33-.92.49-1.3.48-.43-.01-1.25-.24-1.87-.44-.75-.25-1.35-.38-1.3-.79.03-.22.33-.44.9-.66 3.5-1.53 5.83-2.53 7-3.02 3.33-1.38 4.02-1.62 4.47-1.63Z"/></svg>',
  Email:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
  Arrow:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
};

/** Tiny helper: escape text for innerHTML templates. */
window.esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
