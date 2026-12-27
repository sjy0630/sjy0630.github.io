// ============================================================
//  中文版内容（对应 /zh/ 页面），结构与 site.js 一致。
// ============================================================

import { riscCpuRepo, site } from "@/content/site";

export const siteZh = {
  name: "苏姜禹",
  nameAlt: "Jiangyu Su",
  nameAltLang: "en",
  handle: site.handle,
  lang: "zh-CN",

  ui: {
    sections: {
      about: "个人简介",
      news: "近期动态",
      experience: "教育与经历",
      research: "科研经历",
      projects: "代表项目",
      publications: "发表论文",
      honors: "荣誉奖项",
      notes: "学习笔记",
    },
    nav: {
      about: "简介",
      news: "动态",
      experience: "经历",
      research: "科研",
      projects: "项目",
      publications: "论文",
      honors: "荣誉",
      notes: "笔记",
    },
    cv: "个人简历",
    olderNews: "更早动态",
    lessNews: "收起动态",
    close: "关闭",
    code: "代码",
    clickToZoom: "点击图片可放大查看",
    backToTop: "回到顶部 ↑",
    backHome: "← 返回首页",
    homeHref: "#top",
    switchHref: "/",
    switchLabel: "EN",
    switchLang: "en",
  },

  title: "苏姜禹 · Jiangyu Su",
  description:
    "苏姜禹（Jiangyu Su / Su Jiangyu），复旦大学微电子专业本科生。研究兴趣：计算机体系结构、数字芯片设计与 AI 加速器。",

  // 左侧个人信息栏（简洁克制）
  role: "微电子专业本科生",
  affiliation: "复旦大学",
  location: "中国上海",

  socials: site.socials,

  // 右侧正文 — 个人简介与研究方向
  greeting: ["你好，我是", "苏姜禹", "。"],
  about: [
    "我在复旦大学读微电子专业，主要关注",
    ["计算机体系结构、", "AI 加速器", "与软硬件协同设计。"],
    "我喜欢从两个方向思考同一个问题。怎样让模型在现有芯片上高效运行？反过来，如果从模型的计算需求出发，又该怎样设计芯片？",
  ],
  personal: [
    "课余时间，我喜欢", { effect: "guitar", text: "弹吉他" },
    "、", { effect: "swim", text: "游泳" },
    "和", { effect: "magic", text: "练魔术" }, "。",
  ],

  interests: [
    "计算机体系结构",
    "数字芯片设计",
    "AI 加速器与软硬件协同",
    "新型非易失存储器 / 忆阻器建模",
  ],

  // 右侧正文 — 近期动态（保持 3～5 行精简时间线）
  news: [
    {
      date: "2026.12",
      text: "我和队友开源了在 Basys3 FPGA 上实现的五级流水线 RISC-V 处理器和 TinyOS。",
      link: "#risc-v",
      linkLabel: "查看项目",
      extraLink: { href: riscCpuRepo, label: "GitHub" },
    },
    {
      date: "2026.11",
      text: "获 2026 年国家奖学金及复旦大学 2025–2026 学年优秀学生称号。",
    },
    {
      date: "2026.11",
      text: "开源了我独立开发的 FPGA 双人对战游戏《坦克动荡》。",
      link: "https://github.com/sjy0630/tank-battle",
      linkLabel: "GitHub",
    },
    {
      date: "2026 暑期",
      text: "参加香港理工大学（PolyU）暑期学校。",
    },
    {
      date: "2026.07",
      text: "获 2026 Agentic4Systems 暑期学校 GPGPU 设计竞赛（赛道 B）三等奖。",
    },
  ],

  // 右侧正文 — 教育与经历（后续实习等经历可直接在此追加）
  experience: [
    {
      org: "复旦大学",
      period: "2025.09 – 至今",
      role: "微电子专业本科生 · 集成电路与微纳电子创新学院",
      detail: "GPA：4.00 / 4.00 · 专业排名第 1（预计 2029 年毕业）",
    },
    {
      org: "香港理工大学（The Hong Kong Polytechnic University）",
      period: "2026 暑期",
      role: "暑期学校（Summer School）",
      detail: "",
    },
  ],

  // 暂无论文时，自动隐藏该栏目和导航项。
  publications: [],

  // 右侧正文 — 科研经历
  research: [
    {
      title: "VULCAN-2D：二维材料忆阻器物理紧凑建模与仿真",
      period: "2026 – 至今",
      meta: "复旦大学曦源计划本科生科研项目 · 指导老师：朱凯晨",
      link: site.research[0].link,
      desc: "开发面向二维 h-BN / CMOS 1T1M 忆阻器的统一电热耦合与随机紧凑建模框架及仿真器，刻画导电细丝演化、电荷输运、焦耳热效应与循环间/器件间变异性，在单器件、多栅压 1T1M 以及未见交叉阵列单元上完成跨电路验证。",
      figures: [
        {
          src: "/images/vulcan-2d.svg",
          width: 1600,
          height: 900,
          alt: "VULCAN-2D 面向二维 h-BN / CMOS 1T1M 忆阻器的 12 参数电热与随机紧凑模型跨电路及阵列零样本验证结果",
          caption:
            "VULCAN-2D 跨电路多栅压 I–V 统一拟合、交叉阵列零样本迁移与循环间变异性（C2C）包络验证。",
        },
      ],
    },
    {
      title: "Causal Transformer：主动因果发现与实验设计",
      period: "2026 – 至今",
      meta: "复旦大学本科生科研项目",
      link: "",
      desc: "研究未知多变量因果图上的 Transformer 策略学习与分布外泛化，探索模型能否从离线轨迹中推断潜在因果结构并自主选择信息量更高的干预实验。负责合成环境数据生成、PyTorch 模型训练，以及捷径学习与闭环分布偏移的受控实验分析。",
    },
  ],

  // 右侧正文 — 代表项目
  projects: [
    {
      id: "risc-v",
      title: "RISC-V 处理器与 TinyOS",
      period: "2026.12",
      projectRole: "三人合作项目",
      meta: "数字逻辑基础（荣誉课） · Verilog, C, Basys3",
      link: riscCpuRepo,
      extraLink: { href: site.projects[0].extraLink.href, label: "架构设计" },
      desc: "我们三人合作实现了五级流水线 RV32IM 处理器，并在其上运行支持多任务的 TinyOS。通过串口终端，可以在其他任务运行期间向 FPGA 加载并运行新的 C 程序。",
    },
    {
      title: "AEC GPGPU：自定义 128-bit 指令集 GPGPU 设计",
      period: "2026.07",
      meta: "Agentic4Systems 暑期学校设计竞赛（赛道 B）· 三等奖",
      link: site.projects[1].link,
      desc: "三人组队在四天内基于自定义 128-bit 定长指令集完成 GPGPU 设计。参与完整硬件流程：CModel 参考模型编写、Verilog RTL 实现、RTL 与 CModel 协同对齐验证，以及基于 ASAP7 7 nm 工艺流程的综合与 PPA 优化。",
    },
    {
      title: "坦克动荡（Tank Trouble）：基于 FPGA 的双人对战系统",
      period: "2026 秋",
      projectRole: "个人项目",
      meta: "数字逻辑基础（荣誉课） · Verilog, Vivado, Basys3",
      link: site.projects[2].link,
      desc: "我用 Verilog 在 Basys3 FPGA 上独立设计并实现了这款游戏，包括随机迷宫生成、双人操控、碰撞检测和子弹反弹。系统以 25 MHz 运行，支持 32 个坦克朝向，通过 VGA 输出 640 × 480、60 Hz 的画面。",
      figureCols: 2,
      pixelated: true,
      figures: [
        {
          src: "/images/tank-battle-maze.png",
          width: 1280,
          height: 960,
          alt: "640x480 VGA 12x9 随机迷宫双人坦克对战与子弹反弹画面",
          caption: "12×9 随机连通迷宫模式（32 朝向旋转贴图与多子弹反弹）。",
        },
        {
          src: "/images/tank-battle-win.png",
          width: 1280,
          height: 960,
          alt: "640x480 VGA 先得 5 分获胜终局结算与 SW15 RESET 提示画面",
          caption: "先得 5 分获胜的硬件点阵字模终局结算画面（P1 WINS · SW15 RESET）。",
        },
      ],
    },
    {
      title: "树莓派智能小车：视觉跟踪与语音控制",
      period: "2025 秋",
      meta: "具身智能引论课程项目 · Python, YOLOv5, OpenCV, FunASR",
      link: site.projects[3].link,
      desc: "合作搭建树莓派小车的 PC 端感知与闭环控制流程，通过 HTTP 与车端通信；集成 YOLOv5 目标检测、检测间隔的 OpenCV 逐帧跟踪（降低感知延迟）、PID 转向控制，以及基于 Silero VAD 与 SenseVoice/FunASR 的语音指令与模式切换。",
    },
    {
      title: "fdu-cli：复旦校园服务命令行工具",
      period: "2026",
      meta: "开源项目 · Node.js, MCP",
      link: site.projects[4].link,
      desc: "开发复旦校园服务的只读命令行工具和 MCP 服务，让 AI 助手能够查询课表、作业截止时间、考试安排、课程回放、空闲教室和图书馆借阅记录，并获取结构化结果。",
    },
  ],

  // 右侧正文 — 荣誉奖项
  honors: [
    { year: "2026", title: "国家奖学金", detail: "" },
    { year: "2025–2026", title: "复旦大学优秀学生", detail: "" },
    { year: "2026", title: "Agentic4Systems 暑期学校 GPGPU 设计竞赛三等奖", detail: "赛道 B：GPGPU RTL 设计" },
    { year: "2026", title: "美国大学生数学建模竞赛 S 奖", detail: "" },
    { year: "2025", title: "全国大学生数学竞赛三等奖", detail: "上海赛区 · 非数学专业 A 类" },
  ],
};
