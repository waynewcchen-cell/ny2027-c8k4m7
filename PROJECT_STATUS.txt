# PROJECT_STATUS — 2027新年假期（家族旅遊 App）

> 最後更新：2026-12-29（旅遊 App 本機預覽快取版本 `holiday-2027-v64`；折價券 App `japan-coupons-shell-v100`）
> 本文件透過 Synology DS923+ 自動同步至 Google Drive，供手機／iPad 隨身檢視開發進度與規劃下一輪迭代。

---

## 0. 目前線上版本與環境狀態

| 項目 | 狀態 |
| :--- | :--- |
| 旅遊 App 線上版本 | `v64`（https://waynewcchen-cell.github.io/ny2027-c8k4m7/） |
| 折價券 App 線上版本 | `v100`（https://waynewcchen-cell.github.io/japan-coupons/） |
| Unsplash API 串接 | ✅ 完成（`.env` 已設定 `UNSPLASH_ACCESS_KEY`；已實際抓圖 2 張至 `img/auto/` 並回填 `data.js`） |
| Pexels API | ⏸ 未設定（選用備援） |
| Synology DS923+ Cloud Sync / Tailscale 跨國隨身環境 | ✅ 就緒（由使用者完成設定） |
| GitHub Pages 自動部署 | ✅ 兩個 Repo 皆為 GitHub Actions（`build_type=workflow`），push 至 `main` 即自動上線 |
| 本機開發工具 | ✅ Git 2.56 / GitHub CLI 2.108 / Python 3.12 已安裝 |
| 推送方式 | 以隔離暫存 clone 推送（避免 SynologyDrive 內產生大量 `.git` 小檔） |

### v64 新增 1/9 寶吉成長科門診行程（2026-12-29）
- **旅遊 App v64（`ny2027-c8k4m7`）**：
  - 依 `family` 行事曆（ID：`8vv0ast1m8ru3qelroimrnkmro`）於 `data.js` 新增 `ev-0109-clinic`（`2027-01-09` 全天，陪你長大小兒科診所，竹北光明六路東二段 341 號，`03-658-9764`，備註「可能施打抑制針」）。
  - **快取與版本**：`sw.js` 升版至 `holiday-2027-v64`，`index.html` 頁尾標示升至 `v64`。

### v63 WILLER／黑貓地址定案與斑尾住宿官方行前重點（2026-12-29）
- **旅遊 App v63（`ny2027-c8k4m7`）**：
  - **WILLER（`bus-willer` / `ev-willer`）**：移除「性別標註為男性 3 人／性別不符無法搭乘」誤報提醒（池袋線無分男女席）。
  - **黑貓（`kuroneko-1230` / `ev-kuroneko-1230`）**：確認收件地址為「`〒389-2257 長野県飯山市斑尾高原 1101-59 Japan Snowsports（TEL: +81-80-8123-4131）`」，移除地址跨縣市待核警示。
  - **斑尾住宿卡（`stay-ski` / `ev-ski-lodge`）**：補入 Check-in `14:00`（飯山站接駁 `¥4,500` 單程／`¥7,500` 來回）、早餐 `07:00–09:00`、雪場免費接駁班次（每班 7 人需大廳登記，步行約 9 分鐘）、無超商與 ATM／優惠雪票須付現金（住滿 5 晚課程／嚮導／晚餐 9 折）、雪具租借連結 `https://www.chill.ski/bookings`、公用冰箱／微波爐／烤麵包機與開瓶費規定（`¥1,000`/人/日 或 `¥1,500`/瓶，6 道式晚餐禁用）。
  - **快取與版本**：`sw.js` 升版至 `holiday-2027-v63`，`index.html` 頁尾標示升至 `v63`。

### v62 全航班與全旅程卡片稽核修正（2026-12-29）
- **旅遊 App v62（`ny2027-c8k4m7`）**：
  - **四段航班對照 `docs/eva-eticket-*.pdf`（2026/11/07 開票）全檢與修正**：
    - `BR226`：修正座位由誤植 `67H/67J/67K` 為實際 PDF 記載 `67J`（Tammy Y 艙 `594PWM`）／`46J`（Wayne B 艙 `DL9GSQ`）／`46K`（Linus B 艙 `DL9GSQ`），補註跨 PNR 未相鄰提醒與理論 9 件計算式。
    - `BR198`：PDF 僅列 Tammy `21J`（Y 艙），Wayne/Linus 座位空白（標註待確認）；統一 `seatPill` 為 `21J（另2位待確認）`。
    - `BR195`（`22G / 21J / 21K`，皆 B 艙）與 `BR215`（`46H / 46J / 46K`，皆 B 艙）補齊艙等與跨 PNR 標示。
    - 全數移除誤植「`準時不廣播`」、贅字「`戴（帶）口罩`」及混淆字樣「`／豪經 28kg`」；行李計算式統一為 `B/Y 基本 6 + SQ*G 1 + 長榮銀卡 2 = 理論 9 件（單件 23kg）`；貴賓室攜伴改為中性說明（不寫死未確認例外）。
  - **旅程卡片全檢修正**：
    - 黑貓 `kuroneko-1230` / `ev-kuroneko-1230` 補入收據號碼 `5231324066`（含 `copyRefs`），並註記長野 `〒389-2257` 與收據新潟 `〒949-2223` 地址差異待確認。
    - WILLER `45188422` 補入「大人：男性 3 人」性別核對提醒（源自 2026/12/20 確認書 PDF）。
    - `ev-mimaru` 入住時間由 `16:30` 修正為 `17:30`（對齊 WK8207 `17:20` 抵池袋），並於 `stay-mimaru` 補掛官方住客規範 PDF 連結。
    - `ev-ski-lodge` / `stay-ski` 釐清 `#01936`（住宿 5 晚＋2×4hr 課＋接駁，`¥335,000` 已付清）與 `#02113`（加購 `Full Day Ski Lesson × 1`，`¥63,000` 已付清）；`#02126` 註記本機無收據檔待人工確認。
    - **3 層選圖錯配修正**：移除 `ev-1225-guest`（慧娣阿姨來訪新竹）誤綁的高鐵靜態圖 `scene-thsr.jpg` / `banner-thsr.jpg`，交由 3 層選圖落入 `default-visit.jpg`。
  - **快取與版本**：`sw.js` 升版至 `holiday-2027-v62`，`index.html` 頁尾標示升至 `v62`。

### v61 黑貓宅急便預填 QR Code 離線憑證整合與 Google Calendar 同步（2026-12-29）
- **旅遊 App v61（`ny2027-c8k4m7`）**：
  - **QR Code 離線憑證掛載**：將黑貓預填寄件 QR Code 截圖存為 `assets/kuroneko-1230-qr.jpg`（有效期限 `2027年1月23日（土）`），加入 `sw.js` `ASSETS` 預快取（不佔用 `dynamic-media-cache` 25 張上限）。
  - **卡片互動與票證**：於 `data.js` 新增 `kuroneko-1230` 票證並綁定至 `ev-kuroneko-1230`，行程卡片顯示 `QR 寄件碼` 標籤並支援點擊「全螢幕亮碼」或「📄 黑貓 QR Code 截圖」直接離線開啟檢視。
  - **Google Calendar（`family`）已同步並去重**：已將 `2026-12-30 13:50–14:30 JST`「黑貓滑雪宅急便寄送（成田 T1 → 斑尾高原）」寫入 `family` 日曆（ID: `n28q4g05sl3ctpml2ehm006q84`，保留收據號碼 `5231324066`、有效期限 `2027/01/23`、託運單範本與 `assets/kuroneko-1230-qr.jpg` 離線檢視說明），並刪除 Personal 日曆上的重複全天事件（ID: `9sk7kauumrtigeu1c9ggsqr0cc`）。

### v60 航班四層權益、全家航空會員卡夾與單據提醒核對（2026-12-29）
- **旅遊 App v60（`ny2027-c8k4m7`）**：
  - **航班四層權益補齊（`12/30 BR198`、`01/08 BR195`、`01/10 BR215`）**：補齊 PNR／票號／卡號（`594PWM` Tammy `695 2466751926` `SQ*G`、`DL9GSQ` Wayne `695 2466533483` / Linus `695 2466533484` 長榮銀卡）、行李上限 **全家共 9 件免費托運**（`Priority` 橘標掛 `594PWM`）、桃園 T2 15 號星盟金卡櫃台合併辦理（18 號備援、`Zone 1`）／成田 T1 南翼星盟金卡櫃台＋`Gold Track`、貴賓室分工（`The STAR` / `The CLUB`、`United Club` / `ANA Lounge`）與完整長榮銀卡權益摘要（額外 +1 件免費托運、優先登機、訂位優先候補、起飛前 48 小時免費選取部分特選座位、額外 25% 獎勵哩程；桃園 T2 本人免費進 `The CLUB` 不可攜伴、外站成田 T1 無銀卡貴賓室）。
  - **新增「全家航空會員卡夾」（唯讀、一鍵複製卡號）**：新增 Tammy、Wayne、Linus 航空會員卡號至 `data.js` (`meta.airlineWallet`)，於主頁篩選列新增 `💳 航空卡夾` 彈窗及「只看票證與住宿」上方內嵌卡夾（嚴禁放入任何護照號碼或密碼）。
  - **新幹線與單據提醒核對**：補齊 JR-EAST Eki-net `411598833` 與「⚠️ IC 卡尚未綁定（Unregistered），上車前務必綁定 3 張交通 IC 卡」警示；保留 WILLER `45188422`（`15:40` 發車、QR 確認單）、MIMARU `T84DDD460DA5D`（池袋 2-61-1、`03-5927-8877`、住客規範 PDF 提醒）、發票 `#01936` / `#02113` 並補註 Square `#02126`（`2026/12/30` 期限與付款連結核對）。
  - **快取與版本**：`sw.js` 升版至 `holiday-2027-v60`，頁尾標示升至 `v60`。未更動 `life-travel-engine` 與 `japan-coupons`。

### v59 iOS 表單欄位對齊修復（2026-12-27）
- **旅遊 App v59（`ny2027-c8k4m7`）**：
  - 修正「✏️ 修訂行程」與「＋ 新增行程」在 iPhone Safari 上 `日期` 與 `類別` 並排時因 `<input type="date">` 最小寬度撐出欄位及右側標籤換行造成之錯位／重疊問題（`.f-row2` 改為 `minmax(0, 1fr)`、統一 `40px` 高度與 `-webkit-appearance: none`、精簡右側標籤為單行並將說明移至下方提示列）。
  - `sw.js` 升版至 `holiday-2027-v59`，頁尾標示升至 `v59`。

### v58 旅程卡片事後更換類別（2026-12-27）
- **旅遊 App v58（`ny2027-c8k4m7`）**：
  - **所有旅程卡片皆可更換類別**：於「✏️ 修訂行程（類別／時間／地點）」視窗新增「類別」下拉選單，支援 9 大內建類別（餐飲、交通／接送、航班、滑雪、家庭／拜訪、住宿、醫療、公務／證件、其他／彈性）與自訂新類別（`＋ 自訂新類別...`），同時適用於手動新增與既定行程卡片。
  - **同步更新卡片視覺與 3 層選圖**：更換類別後立即更新卡片色彩漸層、類別圖示、自動清除舊換圖快取並依新類別重跑 3 層選圖。
  - **跨裝置雲端＋離線同步**：比照地點覆寫機制建立 `trip_type_overrides` 本機快取與雲端 `__type_overrides__` 筆記同步，線上與離線環境皆即時生效且重整不遺失。
  - **快取與版本**：`sw.js` 升版至 `holiday-2027-v58`，頁尾標示升至 `v58`。

### v57 斑尾滑雪教練費收據歸檔與掛載（2026-12-26）
- **旅遊 App v57（`ny2027-c8k4m7`）**：
  - **斑尾高原（1/3–1/8）滑雪課程收據掛載**：自 Gmail 下載 `Madarao Ski Lesson Payment_20261226.pdf` 並依慣例命名為 `docs/snowsports-lesson-payment-02113.pdf`。
  - **卡片標註與憑證按鈕**：於 `data.js` 的 `ev-ski-lodge` 與 `stay-ski` 票證卡標註「教練費已付清（¥63,000 / Invoice #02113，原價 ¥70,000 享 9 折）」並掛載 `📄 教練費收據 PDF (#02113)` 連結。
  - **專案規範與快取**：新增 `GEMINI.md`（任務分級用模與 `%TEMP%` 隔離推送鐵律）；`sw.js` 升版至 `holiday-2027-v57`，頁尾標示升至 `v57`。

### v53 輕量批次更新（2026-12-24）
- **旅遊 App v53（`ny2027-c8k4m7`）**：
  - **12/30 池袋巴士（WK8207）確認書對齊**：將 12/20 新版 `預約確認書– 預約號碼45188422.pdf` 覆寫至 `docs/willer-confirmation-45188422.pdf`（15:40–17:20，成田 T1 1F 3號站牌 → 池袋西口 7號站牌）。
  - **天氣溫度方塊直接點擊外連**：移除天氣抽屜底部獨立外連按鈕，改為點擊 3 日溫度方塊直接另開新分頁前往斑尾 Snow-Forecast、東京 tenki.jp、台灣 CWA 竹北市預報頁（附 `cursor: pointer` 與 `↗` 提示）。
  - **探索分頁新增神田雪具街 4 家 13 歲青少年採買店**：新增 `Victoria 御茶之水本店`、`Murasaki Sports 神田小川町店`、`Vail Ski Shop`、`FUSO SKI & BOOTS TUNE`（分類 `🛍️購物`，配圖 `img/auto/kanda-ski-gear.jpg`）。
  - **多地點／備案簡短名稱地圖按鈕**：支援 `location`／`備案：` 以 `/`、`｜`、`；` 分隔時渲染多顆獨立 Google 地圖按鈕（如 `📍 Victoria 御茶之水`、`📍 備案：Murasaki 神田`），保留 `A → B` 轉乘雙按鈕（`🛫 出發地地圖`、`🏁 目的地地圖`），3 層選圖仍優先讀取第一個主地點。
  - **快取與推送**：`sw.js` 升至 `holiday-2027-v53`（`dynamic-media-cache` 維持 25 張），透過 `%TEMP%` 隔離 clone 推送至 `main` 後立即清理暫存目錄。

### v52 嚴格 3 層選圖、地點即時編輯與 🔄 換圖（2026-12-24）
- **旅遊 App v52（`ny2027-c8k4m7`）**：
  - **版本與快取**：`sw.js` 升至 `holiday-2027-v52`、`index.html` 頁尾標示升至 `v52`；`dynamic-media-cache` 維持上限 **25 張**；納入既有 `img/default-family.jpg`、`img/default-visit.jpg`、`img/default-business.jpg`（不覆蓋）及 `img/auto/kanda-ski-gear.jpg` 至預快取；`japan-coupons` 維持 `v100` 不動。
  - **修訂／新增地點即時重跑選圖**：`✏️ 修訂`（`#edLoc`）與 `＋ 新增`（`#addLoc`）皆支援編輯 `location`（含 `出發地 → 目的地`），儲存後免重整立即重跑 3 層選圖並更新單／雙地圖導航按鈕。
  - **「🔄 換圖」按鈕（零 AI 額度）**：卡片圖片區加入 `🔄 換圖`，支援輪替下一張候選圖或輸入中／英文關鍵詞重比對本地圖庫與 `core/auto-media.js`（內建雪具、雪衣、拉麵、溫泉等常用中轉英字典），偏好與排除清單存於 `localStorage`（`trip_media_prefs`，附一鍵還原預設）。
  - **嚴格 3 層選圖順序**：① 地點／機構（含 `好市多`、`新竹老爺`、`監理所`、`長榮`、`斑尾`、`Victoria`、`御茶之水`、`神田雪具街`）→ ② 活動主題（`🛍️購物`／`買雪衣`／`雪具` 對應購物雪具圖，嚴禁東京購物退回飯店房型圖）→ ③ 通用兜底（僅純通用社交／拜訪事件套用 `default-family.jpg`、`default-visit.jpg`、`default-business.jpg`）。
  - **隔離推送**：透過 `%TEMP%` 隔離 clone 推送至 `main` 後立即清理暫存目錄。

### v50 / v51 近期穩定性與同步修復（2026-12-21 – 2026-12-24）
- **旅遊 App v50 / v51**：強化雲端筆記與自訂行程同步穩定度、修正滾動與展開細節，並維持 `dynamic-media-cache` 上限 **25 張** 與 `%TEMP%` 隔離推送流程。

### v49 / v100 系統穩定度與雙向回流修復（2026-12-20）
- **旅遊 App v49（`ny2027-c8k4m7`）**：
  - 卸載 `#couponDrawer` / `#couponFrame` 雙重 WebView 疊加，改以獨立分頁開啟 `https://waynewcchen-cell.github.io/japan-coupons/?from=ny2027`。
  - 飄雪動畫監聽 `document.visibilitychange` 與 `saveData`，背景分頁／省流模式暫停 `requestAnimationFrame`，切回前景恢復。
  - 移除 `controllerchange` 自動 `location.reload()`，斷絕連環重載。
  - `dynamic-media-cache` LRU 上限下修至 **25 張**。
- **折價券 App v100（`japan-coupons`）**：
  - 偵測網址參數 `?from=ny2027` 時顯示低調「← 返回行程」按鈕；無參數直接開啟時完全隱藏。
  - 星空／飄雪動畫於背景分頁／`saveData` 時暫停 `requestAnimationFrame`。
  - 接入 `core/sw-cache-template.js`（`dynamic-media-cache` 上限 **25 張**）與頁尾版本標示（`v100`）。

### v48 滾輪修正與頁尾版本標示（2026-12-20）
- **旅遊 App v48**：
  - 3D 雙滾輪時間選擇器：`scrollWheelTo()` 加入程式捲動保護旗標 `isSyncingWheel`（定位後 220ms 釋放），`initWheelDom()` 的 scroll 監聽與 `readCur()` 在旗標開啟時直接略過，避免開啟／定位滾輪的非同步 scroll 事件改寫 `tpState.start / end`；使用者手動滾動與點選行為不變。
  - 頁尾低調版本標示（`<footer class="app-ver">`，例：`v48 · 2026-12-20 12:36`），以 `<!--APP_VERSION_START/END-->` 標記包住。
  - `travel-kit-framework/tools/publish.py` 新增 `stamp_footer_version()`，發布時自動刷新頁尾版號與時間；根目錄 `GEMINI.md` 同步加註此規範。
  - 未動 Apps Script、行程資料與探索卡片。

### v47 探索卡片展開遮擋修復（2026-12-20）
- **旅遊 App v47**（最小必要修復，收合邏輯不變）：
  - 層級檢查：`.exp-map-box`（sticky、`z-index:9`）自成 stacking context；`.exp-item.is-open` 因 `transform` 建立層級但 `z-index:auto`，與同層卡片續排易被相鄰卡片覆蓋。新增 `.exp-item.is-open{z-index:8}`：高於其他卡片、低於漂浮地圖（9）與頁首（12），檢視器（`.viewer` z50）不受影響。
  - 捲動：`alignCardToTop` 在捲動當下（rAF 與 340ms 兩次）重新讀取 `--explore-map-offset` 並加 8px 安全間距（含展開卡片 `translateY(-4px)` 上浮），展開後卡片頂端停在地圖下緣下方；地圖收合／縮放後仍正確。

### v46 框架模組接入（2026-12-20）
- **旅遊 App v46**：
  - 接入 `travel-kit-framework/core/` 副本至專案 `core/`（`auto-media.js`、`ui-interactions.js`、`sw-cache-template.js`），`index.html` 以 `<script type="module">` 載入。
  - **前端即時補圖**：僅對「無指定圖片、落到通用底圖（`img/bg-ski.jpg`、`img/scene-dining-tw.jpg`）」的行程卡片，以及無 `img`/`sceneImg` 的探索卡片（新增 `.exp-photo` 容器）啟動補圖；`saveData`／離線時零流量（探索卡片用 CSS 品牌漸層＋圖示，行程卡片維持原通用本地圖）；線上時以免金鑰 Wikimedia Commons → 官網 favicon 品牌圖示補圖，失敗退回漸層／原圖。既有 `img/` 與 `img/auto/` 精選配圖（好市多、新竹老爺等）完全不覆蓋。
  - **sw.js**：`importScripts('./core/sw-cache-template.js')`，跨網域動態圖片進入 `dynamic-media-cache`（上限 50 張，LRU 淘汰），`activate` 時保留該快取；新增 `core/*.js` 至預先快取；快取版本 `holiday-2027-v46`。
  - **探索頁漂浮地圖修復**：`ResizeObserver` 量測 `#expMapBox` 高度寫入 `--explore-map-offset`，並設定 `html[data-tab="explore"]{scroll-padding-top}` 與 `.exp-item/.exp-folder{scroll-margin-top}`；卡片展開對齊與收合（再點卡片或點空白處）後補償捲動，讓卡片頂端對齊地圖下緣。
  - `auto-media.js` 完整性已檢查（無截斷）；`ui-interactions.js` 修正 `attachImageFallback` 對尚未設定 `src` 之圖片誤觸發備援。

### v45 視覺微調（2026-12-20）
- **旅遊 App v45**：
  - 替換 `img/auto/costco-hsinchu.jpg` 為 **`COSTCO WHOLESALE` 招牌近拍特寫**（`1200×675`，95 KB），紅藍品牌大字清晰置中。
  - 替換 `img/auto/hotel-royal-hsinchu.jpg` 為 **精緻下午茶點心與花茶壺特寫**（`1200×675`，137 KB），取代原本無關下午茶的建築遠景。
  - 同步更新 `scripts/image_hints.json`、`scripts/fetch_images.py` 與 `img/auto/manifest.json` 關鍵字與篩選規則。
  - `sw.js` 升級至 `holiday-2027-v45` 強制更新手機端快取。

### v44 精準修訂（2026-12-20）
- **旅遊 App v44**：
  - 為 12/24「好市多購物」與 12/26「新竹老爺下午茶 w/ 小阿姨」（雲端同步行程）建立品牌／建築實體照片並以 Pillow 裁切為 `1200×675`（16:9）：
    - `img/auto/costco-hsinchu.jpg`（含清晰 `COSTCO WHOLESALE` 招牌，99 KB）
    - `img/auto/hotel-royal-hsinchu.jpg`（擷取自新竹老爺酒店官網 `og:image`，297 KB）
  - 於 `data.js` 新增 `autoImages` 規則並於 `index.html` 的 `resolveAutoImg()` / `renderMap()` 優先套用，同時更新 `scripts/image_hints.json` 與 `scripts/fetch_images.py` 避免被通用關鍵字覆蓋。
  - 移除 12/30 14:40 **Willer 巴士** 展開卡片內文中的行內 QR Code 圖片（`.pass-qr-thumb`），保留下方「全螢幕亮碼」按鈕與 `img/willer-ticket.png`。
  - `sw.js` 升級至 `holiday-2027-v44` 並將兩張新圖加入預先快取。

### v43 / v99 修正（2026-12-20）
- **旅遊 App v43**：
  - `scripts/fetch_images.py` 升級為智慧語意選圖（優先抓取官網 `og:image`，搭配 `scripts/image_hints.json` 的精準英文場景描述與 `prefer`/`avoid` 評分篩選），並以 **Pillow** 依卡片圖框 `16:9` 比例（`1200x675`）做智慧置中裁切與 JPEG 最佳化。
  - 已重新抓取並裁切 `ev-kh-household`（文件檔案畫面，132 KB）與 `ev-1224-errand`（街邊整排機車畫面，212 KB）。
  - `sw.js` 升級至 `holiday-2027-v43` 強制更新快取。
- **折價券 App v99**：
  - 全螢幕檢視器新增「縮小定位關閉」動畫：開啟時記錄來源卡片標題座標（`getBoundingClientRect()`），關閉時（點空白處、非互動區或返回鍵）播放 `240ms` `scale + translate3d + opacity` 過渡動畫朝原卡片標題收合，支援 `prefers-reduced-motion`。
  - `sw.js` 升級至 `japan-coupons-shell-v99`。
- **進度檔雙格式**：同步輸出 `PROJECT_STATUS.md` 與 `PROJECT_STATUS.txt`（方便手機 Google Drive 直接預覽）。

### v42 / v98 增補（2026-12-20）
- **旅遊 App v42**：`fetch_images.py` 新增「關鍵字無結果 → 自動改用城市／景點通用英文關鍵字重試」；已為 `ev-kh-household`、`ev-1224-errand` 抓圖並回填；`sw.js` 預先快取 `img/auto/`。
- **折價券 App v98**：檢視器（卡片展開後的全螢幕畫面）點擊空白或非互動區即可收合；內部按鈕／連結／筆記／地圖皆不會誤觸；券面圖片與 Logo 載入失敗時自動改用品牌漸層封面（防破圖）。

---

## 1. 專案基本資訊
- **線上站點（旅遊 App）**：https://waynewcchen-cell.github.io/ny2027-c8k4m7/
- **線上站點（折價券 App）**：https://waynewcchen-cell.github.io/japan-coupons/
- **GitHub Repos**：
  - `waynewcchen-cell/ny2027-c8k4m7`（v40 → 本次本機更新至 v41）
  - `waynewcchen-cell/japan-coupons`（v97）
- **架構定位**：純靜態 PWA（HTML / CSS / JS），無建置流程，針對 **iOS Safari / PWA** 效能與記憶體優化。
- **隱私設定**：`robots.txt` + `<meta name="robots" content="noindex, nofollow, noarchive">` 避免搜尋引擎索引。

---

## 2. 本次更新（v41）完成項目

1. **卡片展開「點擊任意處收合」互動優化**
   - 覆蓋全站可展開卡片：主行程卡片（`.p-node`）、票證卡片（`.pass-wrap`）與探索卡片（`.exp-item`）。
   - 移除 `.p-det` 與 `.exp-det` 上阻擋收合的 `onclick="event.stopPropagation()"`。
   - 新增全域點擊監聽器 `collapseAllOpenCards()`：點擊空白背景或卡片非互動文字區即可收合。
   - 所有卡片內互動按鈕、連結（地圖、電話、官網、複製代號、文件預覽、筆記區、必帶物品、附近折價券）皆確保 `event.stopPropagation()`，避免誤觸收合。
2. **飛航與接送卡片「出發地／目的地」Google Maps 雙連結**
   - 新增 `getRouteMapQueries(ev)` 與 `renderMapButtonsHtml(ev)`，同時套用於手機版展開卡片（`buildMobileEvDetHtml`）與桌機版側邊檢視器（`buildInspectorHtml`）。
   - 支援手動欄位 `originMapQuery` / `destMapQuery`，亦會自動從 `flight` / `transfer` / `transport`（或交通圖示）的 `location`（`A → B`）拆解清理括號附註後產生 `[📍 出發地地圖]` 與 `[📍 目的地地圖]` 兩個獨立按鈕。
3. **標題橫幅與卡片內容自動配圖機制**
   - **(a) 本機腳本**：新增 `scripts/fetch_images.py`（支援 Unsplash / Pexels API，從 `.env` 讀取金鑰，自動下載並壓縮至 `img/auto/`，支援 `--dry-run`、`--write-data`、`--query` / `--name`）與 `.env.example`。
   - **(b) 前端零破圖 Fallback**：新增 `resolveAutoImg(ev)`（依標題、地點、類型、關鍵字對應現有本機圖片，完全離線可用、無防盜連風險）與 `window.__imgFallback(...)`（`onerror` 失敗時隱藏破圖並套用依類別配色的漸層預設底圖）。
4. **隨身協作與自動部署**
   - 新增 `.github/workflows/deploy-pages.yml`：推送至 `main` 分支後自動發布 GitHub Pages。
   - 新增 `.gitignore`：避免 `.env`、Python 快取與系統暫存檔誤推至 GitHub。
   - 新增本檔案 `PROJECT_STATUS.md`。
   - 遞增 `sw.js` 快取版本：`holiday-2027-v40` → `holiday-2027-v41`。

---

## 3. 完整目錄結構

```text
2027新年假期/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml       # GitHub Pages 自動部署工作流
├── docs/                          # 機票、住宿、新幹線、巴士憑證與航廈平面圖
│   ├── citysuites-receipt-73602686640610.html
│   ├── eva-eticket-linus-DL9GSQ.pdf
│   ├── eva-eticket-tammy-594PWM.pdf
│   ├── eva-eticket-wayne-DL9GSQ.pdf
│   ├── map-changi-t3.html
│   ├── map-nrt-t1.html
│   ├── map-tpe-t2.html
│   ├── mimaru-confirmation-T84DDD460DA5D.pdf
│   ├── shinkansen-receipt-E06409.html
│   ├── shinkansen-receipt-E66043.html
│   ├── snowsports-invoice-01936.pdf
│   └── willer-confirmation-45188422.pdf
├── img/                           # 手動精選與最佳化圖片（含 bg / banner / pass / scene / mask）
│   └── auto/                      # （執行 fetch_images.py 後自動建立與存放）
├── scripts/
│   ├── fetch_images.py            # 智慧語意抓圖 + og:image + Pillow 16:9 裁切腳本
│   └── image_hints.json           # 各行程語意關鍵字與 prefer/avoid 篩選提示
├── .env.example                   # 環境變數範本（不含真實金鑰）
├── .gitignore                     # Git 忽略規則（保護 .env）
├── PROJECT_STATUS.md              # 隨身開發進度與第二階段藍圖備忘
├── PROJECT_STATUS.txt             # 同內容純文字版（手機 Google Drive 預覽用）
├── data.js                        # 行程主資料、票證、探索清單與城市設定
├── icon-192.png                   # PWA 圖示 (192x192)
├── icon-512.png                   # PWA 圖示 (512x512)
├── index.html                     # 主應用程式（樣式、版面、互動與離線邏輯）
├── manifest.json                  # PWA 設定檔
├── robots.txt                     # 禁止搜尋引擎收錄
└── sw.js                          # Service Worker 離線快取（v45）
```

---

## 4. 環境變數需求（敏感金鑰已遮蔽）

請將 `.env.example` 複製為 `.env`（已被 `.gitignore` 排除，**切勿提交至 GitHub**）：

| 變數名稱 | 狀態 | 用途 |
| :--- | :--- | :--- |
| `UNSPLASH_ACCESS_KEY` | `********`（已設定） | `scripts/fetch_images.py` 呼叫 Unsplash API 抓圖 |
| `PEXELS_API_KEY` | `********`（未設定） | `scripts/fetch_images.py` 呼叫 Pexels API 抓圖（備援／優先可調） |

> 至少填入其中一組免費 API Key 即可執行；未執行腳本時，前端仍會以 `resolveAutoImg()` 與 `onerror` 漸層底圖正常顯示。

---

## 5. 跨國隨身開發協作流程

- **同步鏈路**：本機電腦 / NAS（Synology DS923+）⇄ Synology Drive ⇄ Google Drive ⇄ 手機／iPad 檢視 `PROJECT_STATUS.md` 與快速編輯 `data.js`。
- **部署流程**：
  1. 在 GitHub Repo Settings → Pages → Source 選擇 **GitHub Actions**（搭配 `.github/workflows/deploy-pages.yml`）。
  2. 日後修改完成並推送至 `main`（無論是桌機、iPad 或 NAS 網頁版 IDE），GitHub Actions 即自動更新上線。
  3. 每次更新前端檔案後記得遞增 `sw.js` 的 `CACHE_NAME`（如 `v41` → `v42`），手機端 PWA 會自動偵測更新。

> 提醒：目前此本機資料夾（SynologyDrive）尚未綁定 `.git` 倉庫；如需從這台電腦直接 `git push`，請先安裝 `git` 與 `gh` CLI 並初始化／連結 `waynewcchen-cell/ny2027-c8k4m7`。

---

## 6. 第二階段規劃備忘（待本次旅程實戰驗證後啟動）

目標：重構為 **「核心行程主軸 ＋ 可插拔模組 ＋ 依旅程產出精簡版」** 的通用家族旅遊框架。

- **核心行程主軸（Core Shell）**：
  - 共用冬日／主題四模式天空（晝／晨／昏／夜）與設計 tokens。
  - 時間軸、票證卡、Google Maps 雙連結、提醒條、必帶物品擷取、雲端筆記、自動配圖與 PWA 離線快取。
- **可插拔模組（Pluggable Modules）**：
  - `modules/coupons/`：折價券夾（與主程式透過統一 `postMessage` 契約連動，支援獨立部署與嵌入）。
  - `modules/explore/`：美食與景點探索（地圖圖層、評分／禁菸篩選、自訂分類）。
  - `modules/weather-fx/`：天氣／雪況與匯率模組。
  - 透過 `trip.config.json` 以開關旗標（如 `modules.coupons: true/false`）自由啟停，模組升級可自動同步至多趟旅程。
- **精簡版建置器（Lean Trip Builder）**：
  - 依單一旅程的 `config + data.js` 只打包該趟所需的模組、圖片與文件（避免未用到的資源拖慢手機載入與佔用快取空間）。
- **待旅程後回顧的實戰問題（預留記錄區）**：
  - [ ] iOS PWA 在弱網／地鐵站內的快取更新與 Google Sheets 同步體感
  - [ ] 飛航與接送雙地圖連結在實際轉乘時是否需要「路線規劃（dir）」模式
  - [ ] `fetch_images.py` 抓圖品質與人工替換需求
  - [ ] 折價券 APP 是否需獨立補上卡片點擊任意處關閉與 `deploy-pages.yml`
