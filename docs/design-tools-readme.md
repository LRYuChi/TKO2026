# TKO 2027 設計工具範例

適用於 React 19、Vite 6、TypeScript 與 Master UI 2.4。網站本身以 npm 安裝 GSAP 3.15.1，瀏覽網站不用啟動 MCP 或安裝 Skill。這些範例沒有啟用任何第三方服務。

## 1　共用設計指南

下載的 TKO-design-tools.zip 內含隱藏目錄 `.agents/skills/`。每份指南各有一個資料夾與 SKILL.md。SOURCES.md 列出來源、固定版本、授權與可攜版調整。網站原始碼包只附設定範例。

| 用途 | 可選指南 |
| --- | --- |
| 分鏡與版面 | cinematic-ui、oil-ui |
| 動畫與捲動 | gsap-core、gsap-timeline、gsap-scrolltrigger、gsap-react |
| 效能與延伸 | gsap-performance、gsap-utils、gsap-plugins、gsap-frameworks |
| 操作回饋與斷點 | emil-design-eng、viewport-audit |

先將壓縮檔解開到獨立資料夾。挑選需要的資料夾，保留各自的相對路徑與授權。請先檢查同名檔案，保留原有設定。

- Codex 在專案的 `.agents/skills/` 讀取指南。
- Antigravity 可使用工作區的 `.agent/skills/`。若目前版本已能讀取 `.agents/skills/`，共用同一份即可。
- 重新開啟工作區或建立新對話，檢查可用指南。以這個網站為例，可以請助手讀取 docs/treatment.md，運用 gsap-scrolltrigger 檢查正反向捲動，再以 viewport-audit 驗證手機版。使用腳本時需另外準備相應的瀏覽器與套件。

## 2　React Bits 與 shadcn MCP

先將範例中的 `/workspace/TKO2026` 換成專案實際絕對路徑。兩個編輯器共用專案根目錄的 components.json。已有該檔時只需合併 `registries` 裡的 `@react-bits`。首次試用可在獨立工作副本將 components.json.example 複製為 components.json。

- Codex 請合併 codex.config.toml.example 的 shadcn 區塊到 `~/.codex/config.toml`。
- Antigravity 請從 MCP Servers 的管理畫面開啟原始設定，將 antigravity.mcp_config.json.example 的 shadcn 項目併入現有的 mcpServers。啟動時以專案根目錄為工作目錄。
- 兩者皆需 Node.js 和 npx。第一次啟用會下載及執行固定版 shadcn CLI，該工具可讀取工作區環境檔。先在沒有正式站密鑰的工作副本試用。若連線受限，確認可使用 npm、ui.shadcn.com 與 reactbits.dev。
- 連上後先搜尋 `@react-bits` 的 GlareHover，檢視 TypeScript 與純 CSS 版本的授權、依賴和寫入路徑。專案沿用 Master UI，範例中的 Tailwind 欄位只為配合登錄檔格式。避免直接執行 shadcn init 或覆寫 index.css。移植元件時，Vite 的匯入請用相對路徑。

## 3　選用 21st.dev

Codex 可依[官方外掛說明](https://github.com/21st-dev/codex-plugin)使用下列指令，完成帳戶授權後開新對話。這些指令會變更本機設定。

```sh
codex plugin marketplace add 21st-dev/codex-plugin
codex plugin add 21st@21st
```

若使用遠端 MCP，Codex 範例底部也有註解掉的 Streamable HTTP 設定。請擇一啟用。若使用服務核發的 Bearer Token，在啟動編輯器的環境提供 `API_KEY_21ST`，不要將密鑰放進原始碼或 Vite 前端變數。

Antigravity 的遠端範例獨立放在 antigravity.21st.json.example。僅在客戶端支援遠端 HTTP 和服務要求的授權流程時合併 21st 項目，依提示登入。沒有可用帳戶時可以略過。

## 4　範圍與還原

已檢查 JSON、TOML 語法及 shadcn CLI 的 mcp 選項。此雲端環境尚未驗證外部 MCP 連線、授權或元件下載。使用外部服務前請確認資料傳送範圍，勿上傳選手資料。停用時移除自行加入的 MCP 項目、登錄檔項目與指南，再重新載入工作區。

[React Bits 官方範例](https://github.com/DavidHDev/react-bits/blob/6d8aba2fb120c47160fa415418daff032386372a/src/docs/McpServer.jsx) · [React Bits 授權](https://github.com/DavidHDev/react-bits/blob/6d8aba2fb120c47160fa415418daff032386372a/LICENSE.md) · [GSAP Skills](https://github.com/greensock/gsap-skills) · [GSAP 授權](https://gsap.com/standard-license)
