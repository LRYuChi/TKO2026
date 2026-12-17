# 2027 臺灣劍玉公開賽

目前的 MASTER 保留伺服器端維護入口。通過驗證後才提供 V7.1 官網、圖片、字型和示範影片。網站使用 React、Master UI 與 GSAP。

未發布內容存放在加密的 `release/edition.enc`。請在已授權的工作區使用 Node.js 22.13 或更新版本，先執行 `npm ci`，再執行 `npm run dev`。建置、編輯、金鑰輪替和還原方式見[維護入口說明](maintenance/README.md)。

請勿提交解密後的 `event-site/`、`private-site/`、任何環境設定或離線預覽檔。部署須經由 Vercel 的 Node.js Function 或相同的自架驗證服務。
