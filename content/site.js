// ============================================================
//  Site content (English — /)
//  Empty strings "" or empty arrays [] are automatically hidden.
// ============================================================

export const riscCpuRepo = "https://github.com/sjy0630/risc-cpu";

export const site = {
  name: "Jiangyu Su",
  nameAlt: "苏姜禹",
  nameAltLang: "zh-CN",
  handle: "sjy0630",
  lang: "en",

  ui: {
    sections: {
      about: "About",
      news: "News",
      experience: "Education & Experience",
      research: "Research",
      projects: "Selected Projects",
      publications: "Publications",
      honors: "Honors & Awards",
      notes: "Notes",
    },
    nav: {
      about: "About",
      news: "News",
      experience: "Experience",
      research: "Research",
      projects: "Projects",
      publications: "Publications",
      honors: "Honors",
      notes: "Notes",
    },
    cv: "Curriculum vitae",
    olderNews: "Earlier news",
    lessNews: "Show less",
    close: "Close",
    code: "Code",
    clickToZoom: "Click figure to enlarge",
    backToTop: "Back to top ↑",
    backHome: "← Back to home",
    homeHref: "#top",
    switchHref: "/zh/",
    switchLabel: "中文",
    switchLang: "zh-CN",
  },

  title: "Jiangyu Su",
  description:
    "Jiangyu Su (Su Jiangyu / 苏姜禹), undergraduate in Microelectronics at Fudan University. Research interests: computer architecture, digital IC design, and AI accelerators.",

  // Left sidebar profile (concise & restrained)
  role: "Undergraduate in Microelectronics",
  affiliation: "Fudan University",
  location: "Shanghai, China",

  socials: {
    email: "25803040192@m.fudan.edu.cn",
    github: "https://github.com/sjy0630",
    githubLabel: "github.com/sjy0630",
    orcid: "https://orcid.org/0009-0006-6777-0896",
    openreview: "https://openreview.net/profile?id=~Jiangyu_Su1",
  },

  // The first line highlights the research focus without repeating it in tags.
  greeting: ["Hi, I’m ", "Jiangyu", "."],
  about: [
    "I’m a microelectronics undergraduate at Fudan University. My interests lie in ",
    "computer architecture, AI accelerators, and hardware–software co-design.",
    "I like exploring how to adapt models to the hardware we have and how to design hardware for the models we want to build.",
  ],
  personal: [
    "Outside the lab, I enjoy playing ", { effect: "guitar", text: "guitar" },
    ", ", { effect: "swim", text: "swimming" },
    ", and practicing ", { effect: "magic", text: "magic" }, ".",
  ],

  interests: [
    "Computer Architecture",
    "Digital IC Design",
    "AI Accelerators & HW/SW Co-design",
    "Emerging Non-Volatile Memory / Memristors",
  ],

  // Right column — Recent News (keep 3–5 concise highlights)
  news: [
    {
      date: "Dec. 2026",
      text: "My teammates and I open-sourced our five-stage RISC-V processor and TinyOS for the Basys3 FPGA.",
      link: "#risc-v",
      linkLabel: "Project",
      extraLink: { href: riscCpuRepo, label: "GitHub" },
    },
    {
      date: "Nov. 2026",
      text: "I received the National Scholarship and Fudan’s Outstanding Student award.",
    },
    {
      date: "Nov. 2026",
      text: "I open-sourced Tank Trouble, a two-player FPGA game I built on my own.",
      link: "https://github.com/sjy0630/tank-battle",
      linkLabel: "GitHub",
    },
    {
      date: "Summer 2026",
      text: "Attended the Summer School at The Hong Kong Polytechnic University (PolyU).",
    },
    {
      date: "Jul. 2026",
      text: "Won Third Prize (Track B: GPGPU RTL Design) at the 2026 Agentic4Systems Summer School Contest.",
    },
  ],

  // Right column — Education & Experience
  experience: [
    {
      org: "Fudan University",
      period: "Sep. 2025 – Present",
      role: "B.Eng. Student in Microelectronics · College of Integrated Circuits and Micro-Nano Electronics",
      detail: "GPA: 4.00 / 4.00 · Rank: 1st in the college (expected graduation: 2029)",
    },
    {
      org: "The Hong Kong Polytechnic University (PolyU)",
      period: "Summer 2026",
      role: "Summer School Participant",
      detail: "",
    },
  ],

  // Empty sections are hidden in both the page and navigation.
  publications: [],

  // Right column — Research
  research: [
    {
      title: "VULCAN-2D: Physics-Based Compact Modeling of 2D Memristors",
      period: "2026 – Present",
      meta: "FDUROP (Xiyuan) Undergraduate Research Program, Fudan University · Advisor: Prof. Kaichen Zhu",
      link: "https://github.com/sjy0630/VULCAN-2D",
      desc: "Developed a unified electro-thermal and stochastic compact modeling framework and simulator for 2D h-BN / CMOS 1T1M memristors. The model captures conductive-filament dynamics, charge transport, Joule heating, and cycle-to-cycle / device-to-device variability across standalone 1M cells, multi-gate 1T1M structures, and unseen crossbar arrays.",
      figures: [
        {
          src: "/images/vulcan-2d.svg",
          width: 1600,
          height: 900,
          alt: "VULCAN-2D unified 12-parameter electro-thermal and stochastic compact model validation across 1M, multi-gate 1T1M, and 15 unseen crossbar array cells",
          caption:
            "Cross-circuit multi-gate I–V unification, zero-shot crossbar array transfer, and cycle-to-cycle (C2C) variability validation in VULCAN-2D.",
        },
      ],
    },
    {
      title: "Causal Transformer: Active Causal Discovery & Experiment Design",
      period: "2026 – Present",
      meta: "Undergraduate Research Project, Fudan University",
      link: "",
      desc: "Studying Transformer policy learning and out-of-distribution generalization on unknown multi-variable causal graphs, investigating whether a model can infer latent causal structure from offline trajectories and actively select informative interventions. Responsible for synthetic data generation, PyTorch training, and controlled experiments on shortcut learning and closed-loop distribution shift.",
    },
  ],

  // Right column — Selected Projects
  projects: [
    {
      id: "risc-v",
      title: "RISC-V CPU & TinyOS",
      period: "Dec. 2026",
      projectRole: "Team of three",
      meta: "Digital Logic Design (Honors), Fudan University · Verilog, C, Basys3",
      link: riscCpuRepo,
      extraLink: { href: `${riscCpuRepo}/blob/main/docs/Architecture.md`, label: "Architecture (in Chinese)" },
      desc: "Our three-person team built a five-stage RV32IM processor and a small multitasking operating system. From a serial terminal, we can load and run new C programs on the FPGA while other tasks keep running.",
    },
    {
      title: "AEC GPGPU: Custom 128-bit ISA GPGPU Design",
      period: "Jul. 2026",
      meta: "Agentic4Systems Summer School Contest (Track B) · Third Prize",
      link: "https://github.com/ephonic/Agentic4SystemSummerSchoolContest",
      desc: "Designed a GPGPU for a custom 128-bit fixed-length ISA in a three-person team over four days. Contributed across the full hardware flow, including the C reference model, Verilog RTL implementation, RTL/C-model co-verification, and synthesis and PPA optimization on the ASAP7 7 nm flow.",
    },
    {
      title: "Tank Trouble: FPGA-Based Two-Player Game System",
      period: "Fall 2026",
      projectRole: "Individual project",
      meta: "Digital Logic Design (Honors), Fudan University · Verilog, Vivado, Basys3",
      link: "https://github.com/sjy0630/tank-battle",
      desc: "I designed and implemented the game in Verilog on a Basys3 FPGA, from random maze generation and two-player controls to collision detection and bullet ricochets. The 25 MHz design renders 32 tank orientations and outputs 640 × 480 video at 60 Hz over VGA.",
      figureCols: 2,
      pixelated: true,
      figures: [
        {
          src: "/images/tank-battle-maze.png",
          width: 1280,
          height: 960,
          alt: "640x480 VGA output of 12x9 DFS random maze with two rotated tanks and ricocheting bullets",
          caption: "12×9 LFSR-DFS random maze with rotated 32-angle sprites and active ricochet bullets.",
        },
        {
          src: "/images/tank-battle-win.png",
          width: 1280,
          height: 960,
          alt: "640x480 VGA match-over scoreboard screen showing P1 WINS 5 - 4 and SW15 RESET",
          caption: "First-to-5 match-over overlay rendered by the hardware bitmap HUD controller.",
        },
      ],
    },
    {
      title: "Raspberry Pi Smart Car: Vision and Speech Control",
      period: "Fall 2025",
      meta: "Introduction to Embodied Intelligence, Fudan University · Python, YOLOv5, OpenCV, FunASR",
      link: "https://github.com/sjy0630/SmallCar_pro",
      desc: "Co-developed a PC-side perception and closed-loop control pipeline communicating with a Raspberry Pi vehicle over HTTP, integrating YOLOv5 object detection, OpenCV frame-to-frame tracking between sparser detection frames to reduce latency, PID steering, and speech commands via Silero VAD and SenseVoice/FunASR.",
    },
    {
      title: "fdu-cli: Command-Line Tools for Fudan Campus Services",
      period: "2026",
      meta: "Open-source project · Node.js, MCP",
      link: "https://github.com/sjy0630/fdu-cli",
      desc: "Built a read-only CLI and MCP server that give AI assistants structured access to Fudan University services, including class schedules, assignment deadlines, exams, course recordings, available classrooms, and library loans.",
    },
  ],

  // Right column — Honors & Awards
  honors: [
    { year: "2026", title: "National Scholarship", detail: "Ministry of Education of China" },
    { year: "2025–2026", title: "Outstanding Student, Fudan University", detail: "" },
    { year: "2026", title: "Third Prize, Agentic4Systems Summer School GPGPU Design Contest", detail: "Track B: GPGPU RTL Design" },
    { year: "2026", title: "Successful Participant, Mathematical Contest in Modeling (MCM)", detail: "" },
    { year: "2025", title: "Third Prize, Chinese Mathematics Competitions", detail: "Shanghai Division · Non-Math Category A" },
  ],
};
