# 個人網站 / Personal Site

純 HTML/CSS/JS 的個人作品集(Home / Career / Projects / Articles / Albums),無需建置,支援深淺色與手機版。

## 修改內容

所有文字、技能、經歷、專案、文章、相簿都在 [`assets/data.js`](assets/data.js),改完存檔即可。
照片放到 `assets/photos/`,再把路徑填進 `albums`。

## 本機預覽

```bash
python -m http.server 8000
```

## 部署

Settings → Pages → `main` / root。若 repo 命名為 `me`,網址為 `https://<帳號>.github.io/me/`。
