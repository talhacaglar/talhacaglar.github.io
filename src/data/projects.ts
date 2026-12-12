export interface Project {
  id: string;
  name: string;
  description: string;
  /** One line for the home page, where there is no room for the description. */
  short?: string;
  stack: string[];
  /** Public repository. Private projects have no link to show. */
  url?: string;
  /** Shown when there is no public repository. */
  status?: "private repo" | "in development" | "learning project";
  /** AUR package name, where one exists. */
  aur?: string;
  /** 16:9 visual: a real screenshot unless `visual` says otherwise. */
  image?: { src: string; alt: string };
  /**
   * Marks an image that is not a screenshot. "concept": a private project's
   * unshipped UI. "illustration": a drawn picture of published software that
   * could not be screenshotted here. Both show a visible label.
   */
  visual?: "concept" | "illustration";
}

/**
 * The home page, strongest first: the first three are the animated cards,
 * the rest are one line each. Every featured project has an animated drawing
 * (src/lib/emblems.js, listed in src/data/emblems.ts).
 */
export const featuredProjects: Project[] = [
  {
    id: "burun-3d",
    name: "3D Nose Simulation",
    short: "Textured 3D head from phone photos, nose edited in millimetres. 24h hackathon.",
    description:
      "Built with a 4-person team at the 24-hour Marmara Region AI Hackathon: a textured 3D head from phone photos, with the nose edited in millimetres and degrees. I wrote the multi-view FLAME fit and camera alignment. Demo head: Lee Perry-Smith scan, CC BY 3.0.",
    stack: ["Python", "PyTorch", "FLAME", "MediaPipe", "FastAPI", "three.js"],
    url: "https://github.com/talhacaglar/Marmara-Bolgesi-Hackathon",
    image: {
      src: "/projects/burun-3d.webp",
      alt: "Before and after views of a reconstructed 3D head with a reduced nose, profile measurement lines and an anthropometric table",
    },
  },
  {
    id: "akilli-ekstre",
    name: "Akıllı Ekstre",
    short: "Bank statement analyzer with an LLM that can't write numbers.",
    description:
      "Bank statement analyzer. Calculations stay in deterministic code, and an optional LLM explains them by choosing from approved copy, so it writes no numbers or free text.",
    stack: ["Python", "FastAPI", "Pydantic", "OpenAI API", "Next.js"],
    status: "private repo",
    image: {
      src: "/projects/akilli-ekstre-concept.webp",
      alt: "Concept prototype of Akıllı Ekstre showing Turkish monthly spending summaries, a category spending comparison chart, and a validated explanation panel",
    },
    visual: "concept",
  },
  {
    id: "short-video",
    name: "Short Video Automation",
    short: "Topic to voiced, captioned vertical video; long video to LLM-picked clips.",
    description:
      "Turns a topic into a voiced, captioned vertical video, and a long video into short clips an LLM selects from the transcript. Four providers sit behind one layer.",
    stack: ["Python", "Gemini", "Claude", "OpenRouter", "faster-whisper", "FFmpeg"],
    status: "private repo",
    image: {
      src: "/projects/short-video-concept.webp",
      alt: "Concept prototype of a review app for Short Video Automation: a vertical video preview with karaoke captions, a transcript with LLM-selected clips and an approval step",
    },
    visual: "concept",
  },
  {
    id: "lexis",
    name: "Lexis",
    short: "Local-first dictionary with SM-2 spaced repetition and schema-checked Gemini help.",
    description:
      "Local-first dictionary app with SM-2 spaced repetition. Optional Gemini assistance returns JSON against a Pydantic schema, with backoff retries.",
    stack: ["Python", "PyQt6", "Gemini", "SQLite"],
    url: "https://github.com/talhacaglar/Lexis",
    aur: "lexis-git",
    image: {
      src: "/projects/lexis.webp",
      alt: "Lexis vocabulary library with search, filters and nine sample words",
    },
  },
  {
    id: "mcp-chat-gemini",
    name: "MCP Chat for Gemini",
    short: "Terminal chat where Gemini reads and edits documents through MCP.",
    description:
      "A terminal chat app that lets Gemini read and edit sample documents through an MCP server. Adapted from Claude Academy's API course project.",
    stack: ["Python", "Gemini API", "MCP", "prompt_toolkit"],
    status: "learning project",
    image: {
      src: "/projects/mcp-chat-gemini.webp",
      alt: "Terminal demo of Gemini answering questions about sample documents and handling a missing file",
    },
  },
  {
    id: "omarchy-focus",
    name: "Omarchy Focus",
    short: "Pomodoro, task queue and site blocker living in the Omarchy bar.",
    description:
      "Pomodoro timer, task queue and site blocker that live in the Omarchy bar. Click the pill for focus, tasks, sites and stats; a CLI shares the same SQLite database.",
    stack: ["Python", "QML", "SQLite"],
    url: "https://github.com/talhacaglar/omarchy-focus",
    aur: "omarchy-focus",
    image: {
      src: "/projects/omarchy-focus.webp",
      alt: "Omarchy Focus bar panel during a session, with a countdown, session controls and a queue of sample tasks",
    },
  },
  {
    id: "pritingo",
    name: "Pritingo",
    short: "Reliable printing on Canon PIXMA E400-series printers from Linux.",
    description:
      "Print on Canon PIXMA E400-series printers from Linux: one page per job so nothing gets dropped, with guided two-sided printing, many files as one document and a preview of each sheet.",
    stack: ["C++", "Qt", "QML"],
    url: "https://github.com/talhacaglar/pritingo",
    aur: "pritingo",
    image: {
      src: "/projects/pritingo.webp",
      alt: "Pritingo planning a five-page document onto three two-sided sheets",
    },
  },
  {
    id: "stretch-buddies",
    name: "Stretch Buddies",
    short: "Pixel-art buddies lead a one-minute desk stretch every 20 minutes.",
    description:
      "Stardew-style stretch breaks for Omarchy. Twelve pixel-art buddies take turns popping up every 20 minutes to lead a one-minute desk stretch, in eight languages.",
    stack: ["QML"],
    url: "https://github.com/talhacaglar/stretch-buddies",
    image: {
      src: "/projects/stretch-buddies.webp",
      alt: "Stretch Buddies dialog with pixel-art characters leading a seated twist stretch",
    },
  },
  {
    id: "ceviribro",
    name: "ceviribro",
    short: "Keyboard-first terminal translator powered by DeepL.",
    description: "Keyboard-first terminal translator powered by DeepL.",
    stack: ["Python", "Textual", "DeepL"],
    url: "https://github.com/talhacaglar/ceviribro",
    aur: "ceviribro",
    image: {
      src: "/projects/ceviribro.webp",
      alt: "ceviribro translating an English sentence into Turkish in the terminal",
    },
  },
];

/** Listed on /projects only. */
export const otherProjects: Project[] = [
  {
    id: "certification-coach",
    name: "Certification Coach Skill",
    description:
      "Claude Code skill that coaches a day-by-day learning plan with term checks, spaced-repetition cards, diagnostics and interview practice drawn from your own notes and commits.",
    stack: ["Markdown", "Python"],
    url: "https://github.com/talhacaglar/claude-skill-certification-coach",
    image: {
      src: "/projects/certification-coach.webp",
      alt: "Illustration of a terminal session where the Certification Coach skill runs a study flow",
    },
    visual: "illustration",
  },
  {
    id: "lugat",
    name: "lugat",
    description:
      "Keyboard-first terminal app for the TDK Turkish dictionary. Type a word to see meanings, examples, origin, compounds and idioms on one screen; search works without Turkish accents and needs no API key.",
    stack: ["Python", "Textual"],
    url: "https://github.com/talhacaglar/lugat",
    image: {
      src: "/projects/lugat.webp",
      alt: "lugat in a terminal showing the TDK entry for “kitap”: meanings with examples, compound words and idioms, with keyboard shortcuts in the footer",
    },
  },
  {
    id: "notion-dictionary",
    name: "Notion Dictionary Automation",
    description:
      "Terminal workflow that asks Gemini for a word's meaning and an example sentence as JSON, then sends it through an ActivePieces webhook into Notion.",
    stack: ["Python", "Gemini", "ActivePieces"],
    url: "https://github.com/talhacaglar/notion-dictionary-automation",
    image: {
      src: "/projects/notion-dictionary.webp",
      alt: "Illustration of the workflow: a terminal sends a word to Gemini, receives JSON with a meaning and an example, and the entry appears in a Notion database",
    },
    visual: "illustration",
  },
  {
    id: "printhub",
    name: "PrintHub",
    description:
      "Printer and toner management with Active Directory integration, SNMP device discovery, LDAP access, role-based permissions and audit logs. Built during my İşbir internship.",
    stack: ["Electron", "Express", "SQLite"],
    url: "https://github.com/talhacaglar/PrintHub",
    image: {
      src: "/projects/printhub.webp",
      alt: "Illustration of the PrintHub desktop app: printer and toner management with directory integration and an audit log",
    },
    visual: "illustration",
  },
  {
    id: "archsweep",
    name: "archsweep",
    description:
      "Dependency-free TUI in pure Bash that cleans Arch systems: orphans, pacman and AUR caches, journal. Nothing runs until you select it.",
    stack: ["Bash"],
    url: "https://github.com/talhacaglar/archsweep",
    image: {
      src: "/projects/archsweep.webp",
      alt: "archsweep TUI listing five cleanup tasks with the space each would reclaim and whether it needs root, plus a detail panel for the highlighted pacman cache task",
    },
  },
  {
    id: "rv32i",
    name: "RV32I Toolchain",
    description:
      "Assembler and linker for RV32I programs written in C, with object files, symbol resolution, relocations, PicoRV32-oriented memory output and a Flask interface.",
    stack: ["C", "RISC-V", "Flask"],
    url: "https://github.com/talhacaglar/rv32i-assembler-linker",
    image: {
      src: "/projects/rv32i.webp",
      alt: "PicoRV32 Studio web interface with a Fibonacci RV32I program in the editor and the assembler and linker log after a successful build",
    },
  },
  {
    id: "pocketfarm",
    name: "PocketFarm",
    description:
      "Android marketplace connecting farmers and buyers directly, with map-based listings, real-time chat and per-kilogram price offers.",
    stack: ["Java", "Android", "Firebase"],
    url: "https://github.com/talhacaglar/PocketFarm",
    image: {
      src: "/projects/pocketfarm.webp",
      alt: "Illustration of three PocketFarm Android screens: map-based listings, chat and a per-kilogram price offer",
    },
    visual: "illustration",
  },
  {
    id: "dotfiles",
    name: "Dotfiles",
    description: "My Arch Linux and Hyprland setup, with full system backup and restore scripts.",
    stack: ["Shell"],
    url: "https://github.com/talhacaglar/dotfiles",
    image: {
      src: "/projects/dotfiles.webp",
      alt: "Illustration of a tiled Hyprland desktop with terminals showing the backup and restore scripts",
    },
    visual: "illustration",
  },
];

export const projectCount = featuredProjects.length + otherProjects.length;

/** Every project, featured first; each one gets its own page at /projects/<id>/. */
export const allProjects: Project[] = [...featuredProjects, ...otherProjects];

export const projectHref = (project: Project) => `/projects/${project.id}/`;

/** The two most telling parts of a stack, for one-line lists ("Python" alone says little). */
export const stackTells = (project: Project) =>
  project.stack.filter((tool) => tool !== "Python").slice(0, 2).join(" · ") || project.stack[0];
