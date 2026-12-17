# 臺灣劍玉公開賽　維護入口

以 `origin/master` 的 `718d33b` 為底，保留原版邀請卡與功能。試作的捲動敘事、影片等內容留在本機 `feature/tko-rules-reel` 分支 `e56c7e5`。兩者分開建置。維護入口僅用於賽事網站，請勿放在商城的網域根目錄。

## 本機使用

建議使用 Node.js 22.13 或更新版本。

- 原始碼包不含密碼設定。先在根目錄執行 `npm ci`。首次使用或更換密碼時，執行 `npm run gate:setup`，依提示輸入兩次密碼。此操作會產生新的驗證資料與簽章金鑰，寫入 Git 已忽略的 `.env.local`。更換後請重新啟動。
- 此次雲端工作區已完成預覽密碼設定。開發時可執行 `npm run dev`。檢查完整版本時，執行 `npm run build` 後再執行 `npm run preview`，預設位址為 `http://127.0.0.1:4173/`。
- 另附的本機預覽包已建置完成。解壓後進入該資料夾執行 `node maintenance/server.mjs` 即可。預覽包只在本機使用獨立的密碼驗證資料，每次重新啟動都會更換簽章金鑰。

## 部署設定

**請勿把 private-site、原始碼、預覽壓縮檔或 .env.local 放入公開靜態目錄。** 這些檔案必須留在伺服器內。僅使用 GitHub Pages 或把檔案上傳到一般靜態空間無法執行密碼驗證。

### Vercel

本分支附有 `vercel.json`，使用 Node.js Function `api/gate.js` 供應頁面及資源，公開輸出目錄為 `maintenance/public`，只包含 robots.txt。網站實際託管位置仍須以站台管理設定為準。

1. 使用專案根目錄。確認平台沒有沿用原有的 `dist` 輸出路徑和靜態建置覆寫設定。
2. 將本機 `.env.local` 中 `TKO_GATE_CONFIG` 等號右方的完整值放入主機同名的敏感環境變數。勿使用 `VITE_` 前綴，勿公開此值。缺少設定時，入口保持鎖定。密碼及簽章不會被寫進瀏覽器程式碼。
3. 先用獨立測試網域驗證登入、登出及舊資源連結。正式切換前檢查原有 CDN 快取、公開的舊部署與其他網域。此入口無法收回先前下載的內容，也無法保護仍可直接造訪的其他部署。

### 自架 Node.js

在主機端完成 `npm ci` 與 `npm run build`。透過伺服器的機密環境變數提供 `TKO_GATE_CONFIG`，執行 `npm start`。預設只監聽回環位址，可設定 HOST 與 PORT。使用 HTTPS 反向代理時，請保留原始 Host，將所有流量交給同一個入口，並關閉公開快取。正式主機使用 Secure Cookie。

## 使用方式和限制

- 未登入只提供維護表單。輸入正確密碼會回到原版首頁。頁尾「登出預覽」清除瀏覽器 Cookie。登入有效期為 8 小時，過期後下個請求須重新登入。
- 密碼經 scrypt 加鹽驗證，Cookie 由 HMAC 簽章且設有 HttpOnly 和 SameSite。請在 HTTPS 下使用。每個執行個體會限制重試次數，多個執行個體需搭配平台的共用流量限制。
- 更換驗證設定會使所有舊 Cookie 失效。若要公開原版，可將主機指回先前的 `718d33b` 部署。移除環境變數會鎖閉入口。
- 本機執行 `node --test tests/maintenance.test.mjs` 前請先建置。瀏覽器測試 `tests/maintenance_smoke.py` 使用 Python Playwright、本機 Chromium 與一次性測試密碼。請在獨立的本機測試服務設定相符的測試密碼。測試程式只接受回環位址。
