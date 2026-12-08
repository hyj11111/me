/* ============================================================
   個人網站內容都在這個檔案。改完存檔、重新整理就會生效。
   標示「範例」的地方請換成你自己的資料。
   ============================================================ */
window.SITE = {
  name: "你的名字",
  nick: "hyj11111",
  tagline: "範例:研究所學生,對 AI 與機械的交會處很有興趣。",
  bio: "範例:我是○○大學○○所的學生,研究方向是○○。平常喜歡把生活中的小問題寫成小工具,也會把學到的東西整理成文章。歡迎聯絡我!",
  mascotLines: ["戳我!", "哎呀~", "別戳啦", "再戳一次?", "今天也加油", "給你一顆星 ⭐"],
  links: [
    { label: "GitHub", href: "https://github.com/hyj11111", icon: "github" },
    { label: "Email", href: "mailto:you@example.com", icon: "mail" },
    // { label: "LinkedIn", href: "https://linkedin.com/in/你的帳號", icon: "link" },
    // { label: "履歷 CV", href: "cv.pdf", icon: "doc" },
  ],

  skills: [
    { name: "Python", level: 80, emoji: "🐍" },
    { name: "資料分析", level: 70, emoji: "📊" },
    { name: "機器學習", level: 60, emoji: "🧠" },
    { name: "前端網頁", level: 45, emoji: "🌐" },
    { name: "游泳", level: 50, emoji: "🏊" },
    { name: "吉他", level: 30, emoji: "🎸" },
  ],

  work: [
    { org: "範例公司 A", period: "2026/07 – 2026/08", role: "軟體工程實習生", note: "做了什麼、學到什麼,一兩句話。" },
    { org: "範例公司 B", period: "2025/07 – 2025/08", role: "研究助理", note: "可以放成果數字,例如效能提升 30%。" },
  ],
  education: [
    { org: "○○大學", period: "2025/09 – 至今", role: "碩士 · ○○所", note: "實驗室 / 研究主題。" },
    { org: "○○大學", period: "2021/09 – 2025/06", role: "學士 · ○○系", note: "GPA / 名次 / 專題。" },
  ],
  certs: ["範例:TOEIC 900", "範例:某某證照"],

  projects: [
    { title: "分帳計算器", desc: "服務費、小費、各吃各的,自動算出最少轉帳次數。", tags: ["JavaScript", "PWA-ready"],
      demo: "https://hyj11111.github.io/everyday-tools/split-bill/", repo: "https://github.com/hyj11111/everyday-tools" },
    { title: "番茄鐘", desc: "可自訂時間、桌面通知、記錄今天完成幾個番茄。", tags: ["JavaScript"],
      demo: "https://hyj11111.github.io/everyday-tools/pomodoro/", repo: "https://github.com/hyj11111/everyday-tools" },
    { title: "密碼產生器", desc: "用 crypto 亂數產生,全程本機運算,附強度估算。", tags: ["JavaScript", "Web Crypto"],
      demo: "https://hyj11111.github.io/everyday-tools/password-generator/", repo: "https://github.com/hyj11111/everyday-tools" },
    { title: "待辦清單", desc: "截止日、逾期提示、篩選,資料存在自己的瀏覽器。", tags: ["JavaScript", "localStorage"],
      demo: "https://hyj11111.github.io/everyday-tools/todo/", repo: "https://github.com/hyj11111/everyday-tools" },
  ],

  articles: [
    { date: "2026-12-01", title: "範例文章:我的第一個小工具", summary: "寫一兩句摘要。href 可以連到 Medium、部落格或 repo 裡的 Markdown。", href: "#" },
    { date: "2026-11-15", title: "範例文章:研究所生活心得", summary: "寫一兩句摘要。", href: "#" },
  ],

  /* src 留空會顯示漸層佔位圖;放照片請存到 assets/photos/ 再填路徑 */
  albums: [
    { title: "範例相簿:日常", date: "2026", photos: [{ src: "", alt: "照片 1" }, { src: "", alt: "照片 2" }, { src: "", alt: "照片 3" }] },
    { title: "範例相簿:旅行", date: "2025", photos: [{ src: "", alt: "照片 1" }, { src: "", alt: "照片 2" }] },
  ],
};
