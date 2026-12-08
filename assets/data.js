/* ============================================================
   個人網站內容都在這個檔案。改完存檔、重新整理就會生效。
   標示「待補」的地方請換成你自己的資料。
   ============================================================ */
window.SITE = {
  name: "yun",
  nick: "hyj11111",
  tagline: "白天跟薄膜和 AI 模型過招,晚上跟烤箱和鋼琴培養感情 🥐🎹",
  bio: "中興大學的研究生,研究材料,也寫程式、訓練模型。專案做得認真,吐司也烤得認真;" +
       "習慣先把流程畫清楚再動手,不管是 3D 圖、AI 專案還是一爐麵包。歡迎來聊聊!",
  mascotLines: ["戳我!", "哎呀~", "別戳啦", "麵包出爐了嗎?", "今天也加油", "給你一顆星 ⭐"],
  links: [
    { label: "GitHub", href: "https://github.com/hyj11111", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/yunjhen-hsieh-a54264283", icon: "link" },
    { label: "Portfolio", href: "https://app.notion.com/p/Portfolio-and-Certificates_Hsieh-Yun-Jhen-31ea3e08d24480c487dac8817840511f", icon: "doc" },
  ],

  /* level 是大概的自評值,可自行調整 */
  skills: [
    { name: "烘焙", level: 75, emoji: "🥐" },
    { name: "鋼琴", level: 60, emoji: "🎹" },
    { name: "AI / 機器學習", level: 70, emoji: "🧠" },
    { name: "專案管理", level: 70, emoji: "📋" },
    { name: "3D 建模 (SolidWorks)", level: 65, emoji: "🧊" },
    { name: "材料分析 (SEM / EDS)", level: 60, emoji: "🔬" },
    { name: "數位行銷", level: 50, emoji: "📣" },
  ],

  work: [
    { org: "待補:公司或單位", period: "待補", role: "實習 / 研究助理", note: "做了什麼、成果是什麼,一兩句話。" },
    { org: "Chiang Mai Rajabhat University(泰國)", period: "待補", role: "海外交流 / 活動(待補)", note: "請補充內容,例如參與的課程或專案。" },
  ],
  education: [
    { org: "國立中興大學", period: "待補 – 至今", role: "碩士 · 待補系所", note: "研究主題:薄膜金屬玻璃擴散阻障層與銅/錫/銅熱壓接合。" },
    { org: "國立中興大學", period: "待補 – 待補", role: "學士 · 待補系所", note: "GPA / 名次想放再放。" },
  ],
  certs: [
    "iPAS 機器學習工程師",
    "TQC 人工智慧專業",
    "TQC 物聯網進階",
    "CSWA (Certified SolidWorks Associate)",
    "PMA 專案管理",
    "Google 數位行銷",
    "TSMC NTC Training:設備元件與機台基礎",
    "TOEIC",
  ],

  projects: [
    { title: "梅花鹿園數位導覽系統", desc: "Digital Guide System for Sika Deer Farm。有成果影片與成果報告。(簡介待補)", tags: ["導覽系統", "專題"],
      demo: "https://youtu.be/qP9mNWxAPAk", demoLabel: "成果影片" },
    { title: "車牌辨識系統", desc: "License Plate Recognition System。有成果影片。(簡介待補)", tags: ["AI", "影像辨識"],
      demo: "https://youtu.be/NgySupmsR1Q", demoLabel: "成果影片" },
    { title: "EduTailor 線上教育平台", desc: "Online Education Platform,詳細內容見 Portfolio。(簡介待補)", tags: ["Web", "教育"],
      demo: "https://app.notion.com/p/Portfolio-and-Certificates_Hsieh-Yun-Jhen-31ea3e08d24480c487dac8817840511f", demoLabel: "看 Portfolio" },
    { title: "分帳計算器", desc: "服務費、小費、各吃各的,自動算出最少轉帳次數。", tags: ["JavaScript"],
      demo: "https://hyj11111.github.io/everyday-tools/split-bill/", repo: "https://github.com/hyj11111/everyday-tools" },
    { title: "番茄鐘", desc: "可自訂時間、桌面通知、記錄今天完成幾個番茄。", tags: ["JavaScript"],
      demo: "https://hyj11111.github.io/everyday-tools/pomodoro/", repo: "https://github.com/hyj11111/everyday-tools" },
    { title: "密碼產生器", desc: "用 crypto 亂數產生,全程本機運算,附強度估算。", tags: ["JavaScript", "Web Crypto"],
      demo: "https://hyj11111.github.io/everyday-tools/password-generator/", repo: "https://github.com/hyj11111/everyday-tools" },
    { title: "待辦清單", desc: "截止日、逾期提示、篩選,資料存在自己的瀏覽器。", tags: ["JavaScript", "localStorage"],
      demo: "https://hyj11111.github.io/everyday-tools/todo/", repo: "https://github.com/hyj11111/everyday-tools" },
  ],

  articles: [
    { date: "2026-07-28", title: "會議摘要獲接受(共同作者)",
      summary: "Effect of Annealing on Microstructure in a Zr-Based Thin-Film Metallic Glass Diffusion Barrier and Interfacial Reactions during Cu/Sn/Cu Thermocompression Bonding — 於研討會 Phase Stability, Phase Transformations, and Reactive Phase Formation in Electronic Materials XXVI 發表。",
      href: "#" },
  ],

  /* 照片放到 assets/photos/ 再把檔名填進 src;photos 留空會顯示「整理中」 */
  albums: [
    { title: "日常", date: "待補", photos: [] },
    { title: "烘焙作品", date: "待補", photos: [] },
  ],
};
