# 臺灣劍玉公開賽　維護入口

未登入時提供維護頁，登入後顯示 V7.1。沿用既有的 `TKO_GATE_CONFIG`、密碼和八小時工作階段。入口只用於賽事網站，請勿放在商城網域根目錄。

## 建置與編輯

- 使用 Node.js 22.13 或更新版本。在有權編輯的環境以機密變數或已忽略的 `.env.local` 提供本版的完整 `TKO_GATE_CONFIG`。只有網頁登入密碼無法解開原始碼。請勿將設定值放在指令列、Git 或瀏覽器程式碼。
- 執行 `npm ci` 後使用 `npm run dev`。建置與開發指令會先將 `release/edition.enc` 解開至 Git 已忽略的 `event-site/`。已有同版工作目錄時會保留編輯內容。切換版本前先備份並移走舊目錄。若提供的設定無法解密，建置會中止。
- `event-site/App.jsx` 組合各章節，`lineup.js` 為裁判資料，`reels.js` 對應示範影片和招式時間點，`media/` 存放素材。只在有授權的工作區內修改。本機可用 `npm run build` 和 `npm run preview` 驗收。預設位址為 `http://127.0.0.1:4173/`。
- 修改後要交付新版，執行 `npm run edition:pack -- .env.local /安全位置/production.env`。參數為所有要授權的環境檔路徑，每份皆須含有效的 `TKO_GATE_CONFIG`。工具使用隨機 AES-256-GCM 內容金鑰，分別以各環境的伺服器金鑰經 HKDF 衍生的金鑰包裝。儲存庫只提交加密版與公開的部署程式。請從乾淨的工作目錄驗證正式環境可以重建。
- 更換密碼前先備份原設定，執行 `npm run edition:open` 確認可編輯。再產生新設定並重新打包，讓正式部署與新設定相符。直接執行 `npm run gate:setup` 會更換本機金鑰，新的金鑰必須納入該版打包才能使用。若舊密鑰曾外洩，過往提交的內容可能已被讀取。

## 部署設定

**請勿把 private-site、原始碼、預覽壓縮檔或 .env.local 放入公開靜態目錄。** 這些檔案必須留在伺服器內。僅使用 GitHub Pages 或把檔案上傳到一般靜態空間無法執行密碼驗證。

### Vercel

本分支附有 `vercel.json`，使用 Node.js Function `api/gate.js` 供應頁面及資源，公開輸出目錄為 `maintenance/public`，只包含 robots.txt。網站實際託管位置仍須以站台管理設定為準。

1. 使用專案根目錄。確認平台沒有沿用原有的 `dist` 輸出路徑和靜態建置覆寫設定。
2. 保留已授權的正式環境機密變數 `TKO_GATE_CONFIG`，建置階段與執行階段都需可用。勿使用 `VITE_` 前綴，勿公開此值。缺少設定時，入口保持鎖定。密碼及簽章不會被寫進瀏覽器程式碼。
3. 先用獨立測試網域驗證登入、登出及舊資源連結。正式切換前檢查原有 CDN 快取、公開的舊部署與其他網域。此入口無法收回先前下載的內容，也無法保護仍可直接造訪的其他部署。

### 自架 Node.js

在主機端完成 `npm ci` 與 `npm run build`。透過伺服器的機密環境變數提供 `TKO_GATE_CONFIG`，執行 `npm start`。預設只監聽回環位址，可設定 HOST 與 PORT。使用 HTTPS 反向代理時，請保留原始 Host，將所有流量交給同一個入口，並關閉公開快取。正式主機使用 Secure Cookie。

## 使用方式和限制

- 未登入只提供維護表單。輸入正確密碼會回到 V7.1 首頁。頁尾「登出預覽」清除瀏覽器 Cookie。登入有效期為 8 小時，過期後下個請求須重新登入。
- 密碼經 scrypt 加鹽驗證，Cookie 由 HMAC 簽章且設有 HttpOnly 和 SameSite。請在 HTTPS 下使用。每個執行個體會限制重試次數，多個執行個體需搭配平台的共用流量限制。
- 更換驗證設定會使所有舊 Cookie 失效。若要還原登入後的舊版並保留維護入口，可將正式站切回 `2edb593` 對應的已設定密碼部署。執行時缺少環境變數會鎖閉入口。
- 本機執行 `node --test tests/maintenance.test.mjs` 前請先建置。瀏覽器測試 `tests/maintenance_smoke.py` 使用 Python Playwright、本機 Chromium 與一次性測試密碼。請在獨立的本機測試服務設定相符的測試密碼。測試程式只接受回環位址。
