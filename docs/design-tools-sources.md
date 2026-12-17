# TKO 設計與動態指南來源

本包收錄五個開源專案的 12 個 Skill，入口皆為 `.agents/skills/<名稱>/SKILL.md`。每個資料夾都附上游 MIT 授權全文。下列連結固定到本次收錄的提交。

| 專案 | 提交 | 收錄範圍 |
|---|---|---|
| [akseolabs-seo/cinematic-ui](https://github.com/akseolabs-seo/cinematic-ui/tree/2677f4ed16a10b1f278ba68a1eeacad74823bc4e) | `2677f4ed16a10b1f278ba68a1eeacad74823bc4e` | `cinematic-ui` |
| [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui/tree/456e6cf29db8a19c5d709aaedd8f11e5b03448c0) | `456e6cf29db8a19c5d709aaedd8f11e5b03448c0` | `oil-ui` |
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills/tree/aed9cfd3277740755f6bfc1155c7aa645403b760) | `aed9cfd3277740755f6bfc1155c7aa645403b760` | `gsap-core`, `gsap-frameworks`, `gsap-performance`, `gsap-plugins`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-utils` |
| [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/2f93ed7588b98677c9c7906ff60f9691dc4dd50a) | `2f93ed7588b98677c9c7906ff60f9691dc4dd50a` | `emil-design-eng` |
| [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2) | `f8457b0f6c786ae1342d20ecd85ef8e332d652a2` | `viewport-audit` |

## 收錄範圍與授權

- Cinematic UI 2.11.0 收錄指南、references、kit 及本機製作與檢查工具。grade.html 使用的相片標為 Public Domain Mark 1.0，霧景影片與預覽圖為 CC0 1.0，附[作者與原始出處](.agents/skills/cinematic-ui/kit/grade-assets/CREDITS.md)。
- Oil UI 0.37.0 收錄設計指南、references、本機截圖與圖片處理工具，以及比較頁產生器所需的範本與資產。Instrument Serif 字型另依 [SIL OFL 1.1](.agents/skills/oil-ui/assets/fonts/instrument-serif/OFL.txt) 授權。未收錄示範畫廊、其他 Skill、第三方 JavaScript 套件與付費服務。
- GSAP 八個 Skill 的 MIT 授權涵蓋收錄的指南。動畫執行庫、外掛與第三方套件各有自己的授權，需另外取得。
- Emil Design Engineering 收錄 emil-design-eng 入口。文中的 choreograph 屬於同一上游專案的其他選用指南。
- Viewport Audit 收錄入口、五份說明與 measure.js、sweep.mjs。保留上游 disable-model-invocation 設定。其他設計檢查指南由原始專案另行提供。

## 可攜版調整

- Oil UI 入口已移除 allowed-tools、更新指令與第三方生圖預檢，改為使用已授權素材與宿主工具。未收錄 check_update.sh、check_update.py、oiloil-image.mjs、curate-media.mjs。
- Cinematic UI 入口的工具表已標明省略 find-footage.mjs 與 generate-image.mjs。兩套指南的上游延伸文件仍可能提及這些選用服務，請略過未隨附的工具。
- 其他入包的參考文件與工具依照表列提交逐檔核對。打包時僅做靜態檢查，未執行上游腳本。

## 使用條件

- 翻閱指南無須安裝依賴。部分 HTML 範本會連至 CDN 或 Google Fonts，離線檢視時可能缺少字型或示範效果。
- 瀏覽器工具依腳本需要 Node.js、Chrome 或 Playwright。viewport-audit 的 sweep.mjs 從工作目錄載入 Node 版 playwright 與 Chromium。Oil UI 建議 Node.js 22 以上，Python 3.10 以上可產生比較頁。影片和 3D 輸出另需要 ffmpeg 或 Blender。
- 執行前請確認腳本的目標網址及輸出位置。部分工具會啟動本機瀏覽器、清理自身暫存或覆寫同名輸出，請使用專屬輸出目錄。
