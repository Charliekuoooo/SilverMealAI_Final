# SilverMeal AI 銀膳智庫

社區共餐與長照機構的 AI 效期監控與高齡配膳網頁系統（純軟體、不需額外硬體）。
AI-powered food expiration tracking & senior meal planning web app for community meal centers and long-term care facilities (software only, no extra hardware).

## 功能 Features

| 功能 Feature | 說明 Description |
|---|---|
| 效期紅綠燈 Expiry tracker | 拍照用 OCR（Tesseract.js）讀取有效日期，自動分為過期／紅燈（今日）／黃燈（3 天內）／綠燈，依 FIFO 排序。<br>Snap a label; OCR reads the date and sorts items into Expired / Red / Yellow / Green in FIFO order. |
| AI 高齡配膳 AI meal planner | 勾選即期食材，產生優先消化的團膳菜單，附 IDDSI 質地等級做法、蛋白質估算與缺口採購建議。可離線規則配膳，或輸入 Claude API 金鑰使用生成式 AI。<br>Choose expiring items to get a group menu with IDDSI texture steps, protein estimate and shopping tips. Works offline with rules, or with generative AI via a Claude API key. |
| 餐後回饋 Leftover feedback | 每道菜用滑桿記錄剩餘比例（0%–75%+），自動計算浪費金額並更新喜好度；剩很多的菜下次會自動換做法。<br>Slide to record leftovers per dish; waste cost and preference scores update, and often-left dishes get a new method next time. |
| 多語言 Multilingual | 主要語言＋對照語言同時顯示：繁中、English、Tiếng Việt、Bahasa Indonesia、ภาษาไทย、Filipino；菜單可朗讀。<br>Any two of six languages side by side, with read-aloud recipes, for local and migrant kitchen staff. |

## UI 流程 UI flow

`docs/ui-flow.html`：七個步驟的操作流程、替代路徑、畫面架構。
Seven-step user flow, alternate paths and screen map.

## 使用 How to run

直接用瀏覽器開啟 `index.html` 即可，或開啟 GitHub Pages（Settings → Pages → 選擇此分支）。資料只存在使用者瀏覽器的 localStorage。
Open `index.html` in a browser, or enable GitHub Pages. Data stays in the browser's localStorage.

- OCR 與 AI 功能需要網路；離線時可手動輸入日期並使用快速配膳。
  OCR and AI need internet; offline you can type dates and use Quick plan.
- Claude API 金鑰只存在本機瀏覽器，請勿在公用電腦輸入。正式上線建議改由後端代為呼叫 API。
  The API key is stored only in this browser; for production, call the API from a backend instead.
- 越南文、印尼文、泰文、菲律賓文翻譯建議再請母語人士校對。
  Vietnamese, Indonesian, Thai and Filipino text should be reviewed by native speakers.

## 參考文獻 References

- Cichero, J. A., et al. (2017). The IDDSI framework. *Dysphagia, 32*(2), 293–314.
- FAO. (2019). *The state of food and agriculture 2019: Moving forward on food loss and waste reduction.*
- 衛生福利部國民健康署 (2019). 高齡營養飲食質地衛教手冊.
- Volkert, D., et al. (2019). ESPEN guideline on clinical nutrition and hydration in geriatrics. *Clinical Nutrition, 38*(1), 10–47.
