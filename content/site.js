// ============================================================
//  Site content (English — /)
//  Empty strings "" or empty arrays [] are automatically hidden.
// ============================================================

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
    interestsLabel: "Research Interests",
    publicationsPlaceholder: "Coming soon.",
    cv: "Curriculum Vitae (PDF)",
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

  // Right column — About & Research Interests
  about: [
    "I am an undergraduate student in Microelectronics at Fudan University. My interests center on computer architecture, digital IC design, and AI hardware acceleration — in particular, how algorithms, dataflows, and microarchitectures can be co-designed so models run efficiently on silicon.",
    "In research, I have worked on physics-based compact modeling and simulation for 2D-material memristors, as well as Transformer-based causal inference and active experiment design. Alongside coursework, I am studying CS61C (computer architecture), MIT 6.5940 (efficient AI computing), CUDA programming, and GPU architecture. Outside of technical work, I enjoy magic, guitar, amateur astronomy, and swimming.",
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
      date: "Nov. 2026",
      text: "Awarded the National Scholarship and Outstanding Student at Fudan University.",
    },
    {
      date: "Nov. 2026",
      text: "Completed the FPGA-based Tank Trouble system (Digital Logic Design Honors) and open-sourced the RTL.",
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

  // Right column — Publications (empty array shows "Coming soon.")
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
      title: "AEC GPGPU: Custom 128-bit ISA GPGPU Design",
      period: "Jul. 2026",
      meta: "Agentic4Systems Summer School Contest (Track B) · Third Prize",
      link: "https://github.com/ephonic/Agentic4SystemSummerSchoolContest",
      desc: "Designed a GPGPU for a custom 128-bit fixed-length ISA in a three-person team over four days. Contributed across the full hardware flow, including the C reference model, Verilog RTL implementation, RTL/C-model co-verification, and synthesis and PPA optimization on the ASAP7 7 nm flow.",
    },
    {
      title: "Tank Trouble: FPGA-Based Two-Player Game System",
      period: "Fall 2026",
      meta: "Digital Logic Design (Honors), Fudan University · Verilog, Vivado, Basys3 · Completed",
      link: "https://github.com/sjy0630/tank-battle",
      desc: "Designed a modular 25 MHz RTL game system on a Basys3 FPGA outputting 640×480@60Hz VGA. Implemented LFSR-seeded DFS maze generation with loop carving across three configurable map scales (12×9, 8×6, 6×4), ROM-based sprites with 32 tank orientations, fixed-point movement, combinational per-axis wall collision and bullet ricochet, and PS/2 & UART dual-player input.",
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
