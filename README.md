# SilverMeal AI 銀膳智庫

社區共餐與長照機構的 AI 效期監控與高齡配膳網頁系統（純軟體、不需額外硬體）。
AI-powered food expiration tracking & senior meal planning web app for community meal centers and long-term care facilities (software only, no extra hardware).

## 立即試用 Try it now

| 網頁 App（模擬器 simulator） | UI 流程 UI flow |
|---|---|
| **[charliekuoooo.github.io/SilverMealAI_Final](https://charliekuoooo.github.io/SilverMealAI_Final/)** | **[docs/ui-flow.html](https://charliekuoooo.github.io/SilverMealAI_Final/docs/ui-flow.html)** |
| <img src="docs/qr-app.png" width="180" alt="QR code for the app"> | <img src="docs/qr-ui-flow.png" width="180" alt="QR code for the UI flow"> |

手機、平板、電腦都能直接開啟，不用安裝也不用登入。掃 QR code 就能在手機上試用。
Opens on phones, tablets and computers. No install, no sign-in. Scan a QR code to try it on a phone.

**五分鐘試用路線 A five-minute tour**

1. **效期紅綠燈 Expiry tracker**：已經有範例庫存。點紅、黃、綠色塊篩選；拍照或上傳一張食品標籤（或任何印有日期的東西）試試 OCR。
   Sample stock is already loaded. Tap a colour block to filter; take or upload a photo of a food label (or anything with a printed date) to try OCR.
2. **AI 高齡配膳 AI meal planner**：紅燈、黃燈食材已勾好，選質地等級，按「產生菜單 Create menu」。
   Red and yellow items are pre-ticked. Choose a texture level and tap "Create menu".
3. **餐後回饋 Leftover feedback**：按「餐後回饋：記錄剩食」，拉動滑桿，看浪費金額和重量即時變化，再按「儲存」。
   Tap "Record leftovers", move the sliders to see waste cost and weight change, then tap "Save".
4. 右上角換語言，例如「Tiếng Việt＋繁體中文」，看外籍廚工會看到的畫面。
   Switch languages at the top right, e.g. Vietnamese + Chinese, to see what a migrant cook would see.

資料只存在你自己的瀏覽器，不會影響別人。想從頭開始，到「效期紅綠燈」按「清除全部資料」或「重新載入範例」。
Data stays in your own browser and doesn't affect anyone else. To start over, use "Clear all data" or "Reload sample" in the expiry tracker.

## 功能 Features

| 功能 Feature | 說明 Description |
|---|---|
| 效期紅綠燈 Expiry tracker | 拍照用 OCR（Tesseract.js）讀取有效日期，自動分為過期／紅燈（今日）／黃燈（3 天內）／綠燈，依 FIFO 排序。傳統市場買的無標籤食材，選品項或類別後自動帶入建議保存天數（如一般蔬菜 3 天、肉類 3 天、豆腐 1 天；高麗菜、紅蘿蔔等耐放的整顆蔬菜 7 天），可自行修改。沒有標籤時也可直接拍生鮮：手機端 MobileNet 辨識常見蔬果，或在設定 Claude API 金鑰後由 Claude 辨識；效期一律取自本系統的保守天數表（冷藏、未切開），不由 AI 自訂，並須使用者確認。<br>Snap a label; OCR reads the date and sorts items into Expired / Red / Yellow / Green in FIFO order. Unlabeled market food gets a suggested shelf life by item or type (e.g. vegetables 3 days, meat 3, tofu 1; whole cabbage or carrots 7), which the cook can change. Unlabeled food can also be photographed: on-device MobileNet recognizes common fruit and vegetables, or Claude does when an API key is set. The expiry always comes from the app's own cautious table (refrigerated, uncut), never from the AI, and the cook confirms it. |
| AI 高齡配膳 AI meal planner | 勾選即期食材，產生優先消化的團膳菜單，附 IDDSI 質地等級做法、蛋白質估算與缺口採購建議。可離線規則配膳，或輸入 Claude API 金鑰使用生成式 AI。<br>Choose expiring items to get a group menu with IDDSI texture steps, protein estimate and shopping tips. Works offline with rules, or with generative AI via a Claude API key. |
| 餐後回饋 Leftover feedback | 每道菜用滑桿記錄剩餘比例（0%–75%+），並可用 1–5 顆星評分長輩喜不喜歡，評分偏低時可勾原因（太硬、太鹹、太淡、不合口味、份量太多）。系統換算浪費金額並更新喜好度；剩很多或評分 2 顆星以下的菜，下次會自動換做法。熟食當餐吃完、剩下的丟棄，不會留到下一餐；系統只用剩食**紀錄**調整之後的菜色與份量。<br>Slide to record leftovers per dish and rate 1–5 stars whether the elder liked it, with reasons for low ratings (too hard, salty, bland, taste, too much). Waste cost and preference scores update, and dishes often left or rated 2 stars or lower get a new method next time. Cooked food is eaten at that meal and leftovers are thrown away, never served again; only the leftover **records** shape future dishes and portions. |
| 重量估算 Weight estimate | 不用秤：煮了幾公斤來自菜單用量，吃掉／剩下幾公斤來自剩食滑桿；儲存後自動扣除庫存。<br>No weighing: kg cooked comes from the menu amounts, kg eaten and left from the leftover slider; saving takes the amounts off the stock. |
| 營養師建議與攝取監控 Dietitian's plan & intake | 營養師或醫師為個案填寫體重、每公斤蛋白質、每天餐數（換算每餐蛋白質目標）、IDDSI 飲食質地、各類菜每份打菜量與飲食禁忌；**填上確認者與日期後才會套用**，之後只要修改就需重新確認。配膳依此縮放份量、鎖定質地、排除禁忌食材；餐後回饋把剩食換算成每人實際吃下的公克數與蛋白質，連續 3 餐低於目標 75% 會提示告知營養師。<br>A dietitian or doctor enters the person's weight, protein per kg, meals per day (giving a per-meal protein target), IDDSI texture, portion per course and foods to avoid. **It applies only once a confirmer and date are filled in**, and any later change withdraws the confirmation. Menus then follow the portions and texture and leave out avoided foods; leftover feedback turns into grams and protein eaten per person, with a prompt to tell the dietitian after 3 meals under 75% of target. |
| 市場行情 Market prices | 每天自動讀取農業部「農產品交易行情」開放資料，挑出比近一個月便宜、交易量大的當季蔬果，並標出一週內大漲三成以上（常見於颱風、豪雨後）的品項；零售價以批發價 × 1.5 估算（可調）。AI 配膳會優先建議划算的當季食材。<br>Reads the Ministry of Agriculture's daily wholesale prices, lists produce cheaper than its monthly average and traded in volume (in season), and flags items up 30% or more in a week (often after typhoons). Retail is estimated as wholesale × 1.5 (adjustable). The AI planner prefers the good-value items. |
| 多語言 Multilingual | 主要語言＋對照語言同時顯示：繁中、English、Tiếng Việt、Bahasa Indonesia、ภาษาไทย、Filipino；菜單可朗讀。<br>Any two of six languages side by side, with read-aloud recipes, for local and migrant kitchen staff. |

## 期末報告 Final report

- 簡報（含 7 分鐘講稿於備忘錄）：[`docs/Final_銀膳智庫_郭秉軒.pptx`](docs/Final_銀膳智庫_郭秉軒.pptx)
- 簡報 PDF：[`docs/SilverMeal_final_report.pdf`](docs/SilverMeal_final_report.pdf)
- Slides with a 7-minute speaker script in the notes, and a PDF copy.

## UI 流程 UI flow

七個步驟的操作流程、替代路徑與畫面架構。網頁版在 [`docs/ui-flow.html`](docs/ui-flow.html)。
Seven-step user flow, alternate paths and screen map. The web version is [`docs/ui-flow.html`](docs/ui-flow.html).

![SilverMeal AI UI flow](docs/ui-flow.png)

### 重量估算 Weight estimate

![Bought, cooked and eaten weight](docs/weight-flow.png)

## 使用 How to run

直接用瀏覽器開啟 `index.html` 即可，或開啟 GitHub Pages（Settings → Pages → 選擇此分支）。資料只存在使用者瀏覽器的 localStorage。
Open `index.html` in a browser, or enable GitHub Pages. Data stays in the browser's localStorage.

- 標籤辨識使用 `vendor/ocr/` 裡的內建檔案，不依賴外部 CDN；直接雙擊開啟 `index.html` 時會改用 CDN。辨識會顯示進度，可取消，卡住 25 秒自動改成手動輸入。
  Label reading uses the bundled files in `vendor/ocr/`, not an outside CDN (opening `index.html` straight from disk falls back to the CDN). It shows progress, can be cancelled, and switches to typing after 25 s stuck.
- 生成式 AI 配膳需要網路與 Claude API 金鑰；沒有時可用快速配膳。
  The generative AI plan needs internet and a Claude API key; Quick plan works without them.
- Claude API 金鑰只存在本機瀏覽器，請勿在公用電腦輸入。正式上線建議改由後端代為呼叫 API。
  The API key is stored only in this browser; for production, call the API from a backend instead.
- 越南文、印尼文、泰文、菲律賓文翻譯建議再請母語人士校對。
  Vietnamese, Indonesian, Thai and Filipino text should be reviewed by native speakers.

## 未來規劃 Roadmap

專案方向調整為「高齡居家營養與跨語言備餐協作平台」，連接營養師的醫囑和外籍看護、居服員的備餐現場。
The project is moving toward a home-care nutrition and multilingual meal-prep platform that links a dietitian's orders to the caregivers who cook.

1. **營養師端 Dietitian**：建立長輩檔案（床號或代號、診斷、限鉀／限磷／限鈉、限水、蛋白質目標、IDDSI 質地、過敏）。診斷只預先帶入常見限制，由營養師確認；系統比對食品營養成分，並標出互相衝突的建議（例如腎臟病限蛋白 vs. 肌少症高蛋白）。產生醫囑 QR code，不需要後端。
   Resident profile with diagnosis-based defaults the dietitian confirms; foods checked against the national food composition database; conflicting advice is flagged; the order is shared by QR code.
2. **看護端 Caregiver**：掃描醫囑後以印尼文、越南文等母語搭配中文顯示紅綠燈食材卡、依冰箱食材與今日行情產生的備餐步驟（含質地檢查與增加蛋白質的技巧）、拍照或點選食材避雷、語音朗讀。
   Native-language traffic-light food cards, recipes from what is in the fridge and what is cheap today, photo or tap-to-check ingredients, read-aloud.
3. **居服員端 Home-care worker**：15 秒快篩（冰箱與餐桌、進食狀態、精神外觀），符合規則亮紅燈，產生回報文字給家屬與營養師。
   15-second check-in with rule-based red flags and a report to send to family and the dietitian.

醫囑、飲食規則與示警門檻都需經營養師或醫師等醫療專業人員把關後才生效；系統把醫囑轉成看護看得懂的樣子，不自行開立醫囑。本專案不做實際場域試用（需 IRB 審查），以模擬個案測試，不使用真實病患資料。
Orders, diet rules and alert thresholds take effect only after a dietitian or doctor signs them off; the app translates orders, it does not make them. There is no field trial (that would need IRB review): testing uses simulated cases and no real patient data.

## 參考文獻 References

- Cichero, J. A., et al. (2017). The IDDSI framework. *Dysphagia, 32*(2), 293–314.
- FAO. (2019). *The state of food and agriculture 2019: Moving forward on food loss and waste reduction.*
- 衛生福利部國民健康署 (2019). 高齡營養飲食質地衛教手冊.
- Volkert, D., et al. (2019). ESPEN guideline on clinical nutrition and hydration in geriatrics. *Clinical Nutrition, 38*(1), 10–47.

> 本系統僅供備餐輔助參考，不提供診斷或醫療建議；蛋白質目標、飲食質地與禁忌須經營養師或醫師依個案確認。<br>For meal-prep support only, not medical advice. Protein targets, texture levels and foods to avoid must be confirmed by a dietitian or doctor for each person.
