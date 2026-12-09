/* ============================================================
   個人網站內容都在這個檔案。改完存檔、重新整理就會生效。
   ============================================================ */
window.SITE = {
  name: "yun",
  nick: "hyj11111",
  tagline: "白天跟薄膜和 AI 模型過招,晚上跟烤箱和鋼琴培養感情 🥐🎹",
  bio: "中興大學碩士生,逢甲大學人工智慧學士。我活在 AI 軟體和先進封裝材料的交界:" +
       "用 Python 把 SEM 影像量成數字,在 AMD 做過光罩流程儀表板,也在泰國路邊架過邊緣視覺系統。" +
       "做專案認真,烤吐司也認真。歡迎來聊聊!",
  mascotLines: ["戳我!", "哎呀~", "別戳啦", "麵包出爐了嗎?", "今天也加油", "給你一顆星 ⭐"],
  links: [
    { label: "GitHub", href: "https://github.com/hyj11111", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/yunjhen-hsieh-a54264283", icon: "link" },
    { label: "Portfolio", href: "https://app.notion.com/p/Portfolio-and-Certificates_Hsieh-Yun-Jhen-31ea3e08d24480c487dac8817840511f", icon: "doc" },
  ],

  /* level 是大概的自評值,可自行調整 */
  skills: [
    { scene: "python", name: "Python / 資料處理", level: 80, emoji: "🐍" },
    { scene: "ai", name: "AI / 電腦視覺", level: 70, emoji: "🧠" },
    { scene: "sem", name: "材料分析 (SEM / EDS)", level: 70, emoji: "🔬" },
    { scene: "web", name: "全端開發 (ASP.NET / Angular)", level: 55, emoji: "🌐" },
    { scene: "pm", name: "專案管理", level: 70, emoji: "📋" },
    { scene: "cad", name: "3D 建模 (SolidWorks)", level: 65, emoji: "🧊" },
    { scene: "bake", name: "烘焙", level: 75, emoji: "🥐" },
    { scene: "piano", name: "鋼琴", level: 60, emoji: "🎹" },
  ],

  /* 職涯時間軸。type: work / edu / pub;start、end 為 YYYY-MM(end 含當月);
     沒有 end 的是單點事件;upcoming: true 會顯示成虛線卡片;logo 填圖片路徑(相對網站根目錄)會取代文字徽章。 */
  career: [
    { type: "pub", org: "TMS 2027 年會", role: "奧蘭多,美國 · 預計發表", start: "2027-03", upcoming: true, badge: "TMS", color: "#b4691f",
      bullets: ["Phase Stability, Phase Transformations, and Reactive Phase Formation in Electronic Materials XXVI 場次。"] },
    { type: "pub", org: "TMS 2027 年會摘要獲接受", role: "第一作者", start: "2026-07", badge: "TMS", color: "#b4691f",
      bullets: ["Effect of Annealing on Microstructure in a Zr-Based Thin-Film Metallic Glass Diffusion Barrier and Interfacial Reactions during Cu/Sn/Cu Thermocompression Bonding"] },
    { type: "work", org: "AMD", role: "光罩技術實習生 (Mask Technology Intern) · 新竹", start: "2026-06", end: "2026-08", badge: "AMD", color: "#111", logo: "assets/logos/amd.png",
      bullets: ["用 Python 把晶圓廠每日 Excel 報表變成自動化光罩流程追蹤儀表板,人工分析 log 的時間減少 70%。",
                "與晶圓廠介面、佈局團隊一起處理高效能運算晶片下線的 ECO 時程。"] },
    { type: "edu", org: "TSMC NTC 訓練", role: "設備元件與機台基礎 (Equipment Component & Machine Basics)", start: "2026-01", badge: "TSMC", color: "#c0392b",
      bullets: ["半導體設備元件與機台運作基礎課程。"] },
    { type: "edu", org: "國立中興大學 NCHU", role: "碩士 · 智慧科技與循環經濟學院 產業智慧科技學程 · 台中", start: "2025-09", end: "2027-06", note: "預計 2027 夏畢業", badge: "中興", color: "#2f6b3a", logo: "assets/logos/nchu.png",
      bullets: ["GPA 4.04/4.3,班排 6/25(2025–26);指導教授:林明澤。",
                "碩論:Zr 基薄膜金屬玻璃擴散阻障層於 Cu/Sn/Cu 熱壓接合;自寫 Python 影像處理量化 IMC 厚度與孔洞比例,量測準確度提升 45%、處理時間縮短 60%。",
                "修課:半導體封裝材料與製程、真空技術、半導體製造模組實作、FE-SEM 檢測與分析實習。"] },
    { type: "work", org: "Chiang Mai Rajabhat University", role: "AI 與硬體感測實習生 · 泰國", start: "2025-06", end: "2025-08", badge: "CMRU", color: "#7a3b8f",
      bullets: ["設計並部署邊緣電腦視覺系統,偵測偏遠道路上的接駁車並即時通知學生到站。",
                "訓練輕量模型、選型接線,並在網路與天氣都不穩的條件下完成戶外節點安裝。"] },
    { type: "work", org: "鼎新電腦 DigiWin Soft", role: "軟體工程實習生 · 台中", start: "2024-09", end: "2025-04", badge: "鼎新", color: "#1a6fb5",
      bullets: ["維護與開發企業系統核心模組(ASP.NET、Angular、關聯式資料庫)。",
                "建立異常 log 自動監控與資料驗證流程,跨模組資料完整性與系統穩健度提升 30%。"] },
    { type: "work", org: "Brelyon Taiwan", role: "硬體實習生", start: "2024-04", end: "2024-08", badge: "B", color: "#34495e",
      bullets: ["精密設備組裝、進料檢驗 (IQC) 與功能驗證。"] },
    { type: "edu", org: "European Innovation Academy", role: "國際創業營 · 葡萄牙", start: "2023-07", end: "2023-08", badge: "EIA", color: "#e67e22",
      bullets: ["逢甲從 300 多位申請者中選出 25 人之一。",
                "與台、美、卡達組成 5 人團隊,做出 AI 個人化線上學習平台 EduTailor 並設計商業模式。"] },
    { type: "edu", org: "逢甲大學 FCU", role: "學士 · 人工智慧技術與應用學士學位學程 · 台中", start: "2021-09", end: "2025-06", badge: "逢甲", color: "#b03a2e",
      bullets: ["修課:工程數學、機器學習、影像辨識、物件導向程式設計。"] },
  ],
  certs: [
    "iPAS 機器學習工程師",
    "TQC 人工智慧專業",
    "TQC 物聯網進階",
    "CSWA (Certified SolidWorks Associate)",
    "PMA 專案管理",
    "Google 數位行銷",
    "TSMC NTC:設備元件與機台基礎 (2026/01)",
    "TOEIC 705",
  ],

  projects: [
    { title: "Zr 基薄膜金屬玻璃擴散阻障層(碩論)", desc: "研究退火如何改變 Zr 基薄膜金屬玻璃阻障層的微結構,以及它對 Cu/Sn/Cu 熱壓接合界面反應與 IMC 成長的影響,對應 2.5D/3D 晶片堆疊的細間距挑戰。用 SEM、EDS 分析界面,並自寫 Python 影像處理量化 IMC 厚度與孔洞比例,量測準確度提升 45%、處理時間縮短 60%。",
      tags: ["材料", "SEM/EDS", "Python", "OpenCV"] },
    { title: "接駁車到站偵測(泰國)", desc: "戶外邊緣電腦視覺系統:偵測偏遠道路上的接駁車並即時推播給學生。輕量模型、硬體選型到現場安裝都自己完成。",
      tags: ["邊緣 AI", "電腦視覺", "硬體"] },
    { title: "EduTailor 線上教育平台", desc: "參加葡萄牙 European Innovation Academy (EIA) 歐洲創新創業競賽,與台、美、卡達組成的國際團隊,從零做出 AI 個人化線上學習平台並設計商業模式。",
      tags: ["AI", "Web", "創業競賽"],
      demo: "https://app.notion.com/p/Portfolio-and-Certificates_Hsieh-Yun-Jhen-31ea3e08d24480c487dac8817840511f", demoLabel: "看 Portfolio" },
    { title: "水鹿園數位導覽系統", desc: "Digital Guide System for Sika Deer Farm。我負責 coding、數學運算與海報製作;附成果影片與成果報告。",
      tags: ["導覽系統", "專題"], demo: "https://youtu.be/qP9mNWxAPAk", demoLabel: "成果影片" },
    { title: "車牌辨識系統", desc: "License Plate Recognition System。我負責 coding、數學運算與海報製作;附成果影片。",
      tags: ["AI", "影像辨識"], demo: "https://youtu.be/NgySupmsR1Q", demoLabel: "成果影片" },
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
    { date: "2026-07-28", title: "第一作者摘要獲 TMS 2027 年會接受",
      summary: "第一作者。Effect of Annealing on Microstructure in a Zr-Based Thin-Film Metallic Glass Diffusion Barrier and Interfacial Reactions during Cu/Sn/Cu Thermocompression Bonding — 將於 2027 年 3 月美國奧蘭多 TMS 年會的 Phase Stability, Phase Transformations, and Reactive Phase Formation in Electronic Materials XXVI 場次發表。",
      href: "#" },
  ],

  /* 照片放到 assets/photos/ 再把檔名填進 src;photos 留空會顯示「整理中」 */
  albums: [
    { title: "日常", date: "待補", photos: [] },
    { title: "烘焙作品", date: "待補", photos: [] },
  ],
};
