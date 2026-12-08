export type SketchName = "akilli-ekstre" | "short-video";

export interface Project {
  id: string;
  name: string;
  description: string;
  stack: string[];
  /** Public repository. Private projects have no link to show. */
  url?: string;
  /** Shown when there is no public repository. */
  status?: "private repo" | "in development" | "learning project";
  /** AUR package name, where one exists. */
  aur?: string;
  /** A real application screenshot, 16:9. */
  image?: { src: string; alt: string };
  /** Private projects show how the system works in place of a screenshot. */
  sketch?: SketchName;
}

/** The home page grid. AI projects first, then the desktop apps on the AUR. */
export const featuredProjects: Project[] = [
  {
    id: "akilli-ekstre",
    name: "Akıllı Ekstre",
    description:
      "Bank statement analyzer. Calculations stay in deterministic code, and an optional LLM explains them by choosing from approved copy, so it writes no numbers or free text.",
    stack: ["Python", "FastAPI", "Pydantic", "OpenAI API", "Next.js"],
    status: "private repo",
    sketch: "akilli-ekstre",
  },
  {
    id: "burun-3d",
    name: "3D Nose Simulation",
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
    id: "mcp-chat-gemini",
    name: "MCP Chat for Gemini",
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
    id: "short-video",
    name: "Short Video Automation",
    description:
      "Turns a topic into a voiced, captioned vertical video, and a long video into short clips an LLM selects from the transcript. Four providers sit behind one layer.",
    stack: ["Python", "Gemini", "Claude", "OpenRouter", "faster-whisper", "FFmpeg"],
    status: "private repo",
    sketch: "short-video",
  },
  {
    id: "lexis",
    name: "Lexis",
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
    id: "omarchy-focus",
    name: "Omarchy Focus",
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
    id: "ceviribro",
    name: "ceviribro",
    description: "Keyboard-first terminal translator powered by DeepL.",
    stack: ["Python", "Textual", "DeepL"],
    url: "https://github.com/talhacaglar/ceviribro",
    aur: "ceviribro",
    image: {
      src: "/projects/ceviribro.webp",
      alt: "ceviribro translating an English sentence into Turkish in the terminal",
    },
  },
  {
    id: "stretch-buddies",
    name: "Stretch Buddies",
    description:
      "Stardew-style stretch breaks for Omarchy. Twelve pixel-art buddies take turns popping up every 20 minutes to lead a one-minute desk stretch, in eight languages.",
    stack: ["QML"],
    url: "https://github.com/talhacaglar/stretch-buddies",
    image: {
      src: "/projects/stretch-buddies.webp",
      alt: "Stretch Buddies dialog with pixel-art characters leading a seated twist stretch",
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
  },
  {
    id: "lugat",
    name: "lugat",
    description:
      "Keyboard-first terminal app for the TDK Turkish dictionary. Type a word to see meanings, examples, origin, compounds and idioms on one screen; search works without Turkish accents and needs no API key.",
    stack: ["Python", "Textual"],
    url: "https://github.com/talhacaglar/lugat",
  },
  {
    id: "notion-dictionary",
    name: "Notion Dictionary Automation",
    description:
      "Terminal workflow that asks Gemini for a word's meaning and an example sentence as JSON, then sends it through an ActivePieces webhook into Notion.",
    stack: ["Python", "Gemini", "ActivePieces"],
    url: "https://github.com/talhacaglar/notion-dictionary-automation",
  },
  {
    id: "printhub",
    name: "PrintHub",
    description:
      "Printer and toner management with Active Directory integration, SNMP device discovery, LDAP access, role-based permissions and audit logs. Built during my İşbir internship.",
    stack: ["Electron", "Express", "SQLite"],
    url: "https://github.com/talhacaglar/PrintHub",
  },
  {
    id: "archsweep",
    name: "archsweep",
    description:
      "Dependency-free TUI in pure Bash that cleans Arch systems: orphans, pacman and AUR caches, journal. Nothing runs until you select it.",
    stack: ["Bash"],
    url: "https://github.com/talhacaglar/archsweep",
  },
  {
    id: "rv32i",
    name: "RV32I Toolchain",
    description:
      "Assembler and linker for RV32I programs written in C, with object files, symbol resolution, relocations, PicoRV32-oriented memory output and a Flask interface.",
    stack: ["C", "RISC-V", "Flask"],
    url: "https://github.com/talhacaglar/rv32i-assembler-linker",
  },
  {
    id: "pocketfarm",
    name: "PocketFarm",
    description:
      "Android marketplace connecting farmers and buyers directly, with map-based listings, real-time chat and per-kilogram price offers.",
    stack: ["Java", "Android", "Firebase"],
    url: "https://github.com/talhacaglar/PocketFarm",
  },
  {
    id: "dotfiles",
    name: "Dotfiles",
    description: "My Arch Linux and Hyprland setup, with full system backup and restore scripts.",
    stack: ["Shell"],
    url: "https://github.com/talhacaglar/dotfiles",
  },
];

export const projectCount = featuredProjects.length + otherProjects.length;
