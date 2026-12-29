window.TRIP_DATA = {
  meta: {
    title: "2027新年假期",
    dateRange: "2026/12/19 – 2027/01/10",
    couponUrl: "https://waynewcchen-cell.github.io/japan-coupons/",
    travelers: [
      { id: "tammy", name: "Tammy", fullName: "LIN HAOFAN", ref: "594PWM", ticket: "695 2466751926", tier: "新航金卡 SQ*G", ffp: "KF 8845818357 / BR 3309852140GC", bags: "3件（2+1 SQ*G · Priority 橘標）" },
      { id: "wayne", name: "Wayne", fullName: "CHEN WEI CHUNG", ref: "DL9GSQ", ticket: "695 2466533483", tier: "長榮銀卡", ffp: "BR 3320520361", bags: "3件（2+1 銀卡）" },
      { id: "linus", name: "Linus", fullName: "CHEN HSIN", ref: "DL9GSQ", ticket: "695 2466533484", tier: "長榮銀卡", ffp: "BR 3330261712", bags: "3件（2+1 銀卡）" }
    ],
    baggageSummary: "全家理論共 9 件免費托運（B/Y 經濟艙基本各 2 件＝6 件 ＋ Tammy SQ*G +1 ＋ Wayne/Linus 長榮銀卡各 +1；單件上限 23kg）· Priority 橘標掛 594PWM（跨 PNR 併辦與 SQ*G 資格請報到時出示卡號核驗）",
    airlineWallet: [
      {
        id: "tammy",
        name: "Tammy",
        badge: "SQ*G 星盟金卡",
        cards: [
          { airline: "長榮 EVA", number: "3309852140GC", note: "" },
          { airline: "新航 SQ", number: "8845818357", note: "SQ*G" },
          { airline: "華航 CI", number: "CT5752056", note: "" },
          { airline: "星宇 JX", number: "101177801", note: "" },
          { airline: "Asia Miles", number: "1928072647", note: "卡 1" },
          { airline: "Asia Miles", number: "1092325035", note: "卡 2" }
        ]
      },
      {
        id: "wayne",
        name: "Wayne",
        badge: "長榮銀卡",
        cards: [
          { airline: "長榮 EVA", number: "3320520361", note: "銀卡" },
          { airline: "新航 SQ", number: "8846140744", note: "" },
          { airline: "華航 CI", number: "CK 0404662", note: "" },
          { airline: "星宇 JX", number: "101284234", note: "" },
          { airline: "Asia Miles", number: "1538978809", note: "" },
          { airline: "ANA", number: "4394003601", note: "" },
          { airline: "Emirates", number: "EK 718 228 744", note: "" }
        ]
      },
      {
        id: "linus",
        name: "Linus",
        badge: "長榮銀卡",
        cards: [
          { airline: "長榮 EVA", number: "3330261712", note: "銀卡" },
          { airline: "新航 SQ", number: "8846141665", note: "" },
          { airline: "華航 CI", number: "WE3726123", note: "" },
          { airline: "星宇 JX", number: "101178114", note: "" },
          { airline: "Asia Miles", number: "1668457039", note: "" },
          { airline: "澳洲航空 QF", number: "1977461217", note: "" }
        ]
      }
    ]
  },

  cities: [
    { id: "hsinchu", name: "新竹竹北", lat: 24.8066, lon: 121.0386, snow: false, weatherUrl: "https://www.cwa.gov.tw/V8/C/W/Town/Town.html?TID=1000401" },
    { id: "kaohsiung", name: "高雄", lat: 22.6273, lon: 120.3014, snow: false, weatherUrl: "https://www.cwa.gov.tw/V8/C/W/Town/Town.html?TID=6400100" },
    { id: "tokyo", name: "東京池袋", lat: 35.7295, lon: 139.7109, snow: false, weatherUrl: "https://tenki.jp/forecast/3/16/4410/13100/" },
    { id: "madarao", name: "斑尾高原", lat: 36.8467, lon: 138.2886, snow: true, elev: "910m–1,382m", snowForecastUrl: "https://www.snow-forecast.com/resorts/MadaraoKogen/6day/mid", officialSnowUrl: "https://www.madarao.jp/ski", weatherUrl: "https://www.snow-forecast.com/resorts/MadaraoKogen/6day/mid" }
  ],

  autoImages: [
    { match: "好市多|costco", img: "img/auto/costco-hsinchu.jpg" },
    { match: "新竹老爺|hotel royal|le caf[eé]", img: "img/auto/hotel-royal-hsinchu.jpg" },
    { match: "監理所|監理站", img: "img/auto/ev-1224-errand.jpg" },
    { match: "victoria|ヴィクトリア|ビクトリア|御茶之水|御茶ノ水|お茶の水|御茶水|ochanomizu|神田雪具|神田小川町|神田スポーツ|神田|kanda|alpen|石井スポーツ", img: "img/auto/kanda-ski-gear.jpg" }
  ],

  mapAnchors: [
    { id: "a-mimaru", kind: "hotel", name: "🏨 MIMARU 東京池袋（我們的飯店）", desc: "12/30–1/3 住宿 · 豊島区池袋 2-61-1", lat: 35.7336, lon: 139.7076 },
    { id: "a-shabutsu", kind: "booked", name: "⭐ 12/31 已訂｜銀座しゃぶ通", desc: "18:30–20:30 · Dinner with John's", lat: 35.6698, lon: 139.7634 },
    { id: "a-hokuto", kind: "booked", name: "⭐ 1/1 已訂｜大衆すき焼き 北斗", desc: "18:30–20:30 · Dinner with Madarao group", lat: 35.6708, lon: 139.7611 }
  ],

  timeline: [
    { id: "ev-br226", date: "2026-12-19", time: "13:15", endTime: "17:50", tz: "SIN→TPE", title: "長榮 BR226 新加坡 → 台北", type: "flight", icon: "plane", status: "confirmed", region: "tw", location: "新加坡樟宜機場 T3 → 桃園機場 T2", mapQuery: "Taoyuan International Airport Terminal 2", phone: "+65-3138-9732", seatPill: "67J / 46J / 46K", passId: "flight-br226", tips: ["😷 上飛機請記得戴口罩", "【跨 PNR 座位提醒】Tammy（594PWM · Y 艙）67J｜Wayne（DL9GSQ · B 艙）46J｜Linus（DL9GSQ · B 艙）46K（兩筆 PNR 座位未相鄰，報到時可詢問調整）", "【行李計算】B/Y 基本 6 件（各 2 件）＋ Tammy SQ*G +1（報到須出示卡號 8845818357）＋ Wayne/Linus 長榮銀卡各 +1 ＝ 理論共 9 件免費托運（單件 23kg）；PDF 票面僅列基本 2PC", "【貴賓室待確認】樟宜 T3 跨 PNR 攜伴及長榮銀卡資格建議出發前向櫃台核驗"] },
    { id: "ev-pickup-1219", date: "2026-12-19", time: "17:50", endTime: "19:00", tz: "TPE", title: "接機 BR226 → 竹北家", type: "transfer", icon: "car", status: "confirmed", region: "tw", location: "桃園機場 T2 → 新竹縣竹北市光明六路東二段460號（捷寶新世紀）", mapQuery: "新竹縣竹北市光明六路東二段460號", phone: "0953-100134", sceneImg: "img/scene-van.jpg", rowImg: "img/banner-van.jpg", rowStyle: "van", sceneFit: "contain", tips: ["司機：劉騰驤（0953-100134）", "車號：RFT-1981（黑色賓士 VITO）", "抵達 T2 領完行李後與接機司機聯繫"] },
    { id: "ev-kh-goose", date: "2026-12-21", time: "12:00", endTime: "13:30", tz: "TPE", title: "嘉義民雄鵝肉亭", type: "dining", icon: "dining", status: "confirmed", region: "tw", location: "嘉義縣民雄鄉和平路33號", mapQuery: "嘉義民雄鵝肉亭", phone: "+886-5-206-1602", sceneImg: "img/scene-goose.jpg", rowImg: "img/banner-goose.jpg", rowStyle: "sign", sceneFit: "wide", scenePos: "center 50%" },
    { id: "ev-kh-mutton", date: "2026-12-21", time: "17:00", endTime: "18:30", tz: "TPE", title: "岡山德昌羊肉", type: "dining", icon: "dining", status: "confirmed", region: "tw", location: "高雄市岡山區柳橋西路70號", mapQuery: "岡山德昌羊肉", phone: "07-625-7070", website: { label: "🌐 德昌羊肉官網", url: "https://dechangmutton.wixsite.com/dechang" }, sceneImg: "img/scene-mutton.jpg", rowImg: "img/banner-mutton.jpg", rowStyle: "sign", sceneFit: "wide", scenePos: "center 50%", tips: ["如需點烤羊排建議提前備註預留"] },
    { id: "ev-kh-hotel", date: "2026-12-21", time: "19:00", endTime: "12/23", tz: "TPE", title: "入住：城市商旅 高雄真愛館", type: "stay", icon: "hotel", status: "confirmed", region: "tw", location: "高雄市鹽埕區大義街1號", mapQuery: "城市商旅 高雄真愛館", phone: "07-521-5116", passId: "stay-kh", tips: ["港景雙人房 12/21–12/23（已付清）", "必帶：多帶 1 條毛巾、個人盥洗備品（牙刷、牙膏等，台灣旅宿不提供一次性備品）"] },
    { id: "ev-kh-vaccine", date: "2026-12-22", time: "09:00", endTime: "09:45", tz: "TPE", title: "為好診所打流感疫苗", type: "medical", icon: "hospital", status: "optional", region: "tw", location: "高雄市鼓山區九如四路957號", mapQuery: "為好診所 高雄", phone: "07-521-5489", sceneImg: "img/scene-weihao.png?v=27", sceneFit: "contain", sceneBlend: "multiply" },
    { id: "ev-kh-household", date: "2026-12-22", time: "10:00", endTime: "11:00", tz: "TPE", title: "鼓山戶政事務所申請戶籍謄本", type: "civic", icon: "gov", status: "confirmed", region: "tw", location: "高雄市鼓山區鼓山二路166號1樓", mapQuery: "鼓山戶政事務所", phone: "07-551-0404", tips: ["下午公證前需先申請完成，請攜帶身分證與印章"], sceneImg: "img/auto/ev-kh-household.jpg" },
    { id: "ev-kh-notary", date: "2026-12-22", time: "15:00", endTime: "15:30", tz: "TPE", title: "高雄意定監護公證（張競文事務所）", type: "civic", icon: "scales", status: "confirmed", region: "tw", location: "臺灣高雄地方法院所屬民間公證人張競文事務所（高雄市鼓山區美術東四路31號）", mapQuery: "高雄市鼓山區美術東四路31號", phone: "07-522-6125", sceneImg: "img/scene-notary.jpg", rowImg: "img/banner-notary.jpg", rowStyle: "sign", scenePos: "center 8%", tips: ["必帶：身分證件、印章、上午申請之戶籍謄本、契約影本 7 份"] },
    { id: "ev-kh-hotpot", date: "2026-12-22", time: "18:00", endTime: "20:00", tz: "TPE", title: "牛老大火鍋", type: "dining", icon: "dining", status: "confirmed", region: "tw", location: "高雄市前金區自強三路281號（大立百貨對面）", mapQuery: "牛老大涮牛肉 高雄總店", phone: "07-272-0006", sceneImg: "img/scene-niulaoda.jpg", scenePos: "center 32%", tips: ["已備註預留 2 份牛五花、2 份牛舌"] },
    { id: "ev-kh-tammy-hsr", date: "2026-12-23", time: "10:00", endTime: "11:30", tz: "TPE", title: "Tammy 搭高鐵回竹北家", type: "transfer", icon: "shinkansen", status: "confirmed", region: "tw", location: "高鐵左營站 → 高鐵新竹站", mapQuery: "高鐵左營站", appLink: { label: "📱 開啟 T-EX 購票 App", url: "https://apps.apple.com/tw/app/id468963664" }, website: { label: "🚄 台灣高鐵官網訂票", url: "https://www.thsrc.com.tw/" }, sceneImg: "img/scene-thsr.jpg", rowImg: "img/banner-thsr.jpg", scenePos: "center 62%", tips: ["📞 13:30–14:30 電話會議（建議搭 11:00 前班次確保準時到家）", "0624 次｜10:00 → 11:23（1h23m · 自由座 10–12 車）★較快", "0818 次｜10:25 → 12:07（1h42m · 自由座 10–12 車）", "0628 次｜10:35 → 11:56（1h21m · 自由座 10–12 車）★最快", "0630 次｜11:00 → 12:23（1h23m · 自由座 10–12 車）★較快", "0822 次｜11:25 → 13:07（1h42m · 自由座 10–12 車）"] },
    { id: "ev-kh-tsuiyuan", date: "2026-12-23", time: "12:00", endTime: "14:00", tz: "TPE", title: "漢神巨蛋翠園聚餐", type: "dining", icon: "dining", status: "confirmed", region: "tw", location: "高雄市左營區博愛二路767號9樓", mapQuery: "漢神巨蛋翠園餐廳", phone: "07-555-9168", website: { label: "🌐 漢來美食官網", url: "https://www.hilai-foods.com/" }, sceneImg: "img/scene-tsuiyuan.png", sceneFit: "contain" },
    { id: "ev-1224-errand", date: "2026-12-24", time: "", tz: "TPE", title: "日本駕照、機車報廢", type: "option", icon: "license", status: "optional", region: "tw", location: "新竹監理所", mapQuery: "新竹區監理所", tips: ["依當日空檔前往新竹監理所辦理"], sceneImg: "img/auto/ev-1224-errand.jpg" },
    { id: "ev-1224-dentist", date: "2026-12-24", time: "14:30", endTime: "15:30", tz: "TPE", title: "Wayne 看牙醫", type: "medical", icon: "tooth", status: "confirmed", region: "tw", location: "河堤小樹牙醫診所（新竹縣竹北市嘉豐六路二段172號1、2樓）", mapQuery: "河堤小樹牙醫診所 竹北", phone: "03-668-2977", website: { label: "🌐 河堤小樹官網", url: "https://www.littletreeclinic.com.tw/" }, sceneImg: "img/scene-dentist.png", sceneFit: "contain", tips: ["必帶：現金 NT$13,000"] },
    { id: "ev-1224-dinner", date: "2026-12-24", time: "18:00", endTime: "21:00", tz: "TPE", title: "晚上聚會：Dinner w/ 相撲、王麗堯", type: "dining", icon: "dining", status: "confirmed", region: "tw", location: "新竹", sceneImg: "img/scene-home-cello.jpg", scenePos: "center 55%" },
    { id: "ev-1225-guest", date: "2026-12-25", time: "全天", tz: "TPE", title: "慧娣阿姨來訪新竹", type: "family", icon: "visit", status: "confirmed", region: "tw", location: "竹北家／竹東／北埔" },
    { id: "ev-1227-family", date: "2026-12-27", time: "全天", tz: "TPE", title: "大溫馨家族聚會", type: "family", icon: "family", status: "confirmed", region: "tw", location: "北埔／南埔", sceneImg: "img/scene-bungalow.jpg", rowImg: "img/banner-bungalow.jpg", rowStyle: "bungalow", sceneRatio: "2.11/1", scenePos: "center 48%" },
    { id: "ev-1228-walter", date: "2026-12-28", time: "", tz: "TPE", title: "Wayne：找董董 Walter", type: "option", icon: "visit", status: "optional", region: "tw", location: "兆豐銀行（10424台灣臺北市中山區中原里吉林路100號）", mapQuery: "兆豐銀行 台北市中山區吉林路100號", sceneImg: "img/scene-megabank.png", sceneFit: "contain", tips: ["必帶：禮物（LEGO）"] },
    { id: "ev-1228-clinic", date: "2026-12-28", time: "14:00", endTime: "15:00", tz: "TPE", title: "寶吉成長科門診", type: "medical", icon: "hospital", status: "optional", region: "tw", location: "陪你長大小兒科診所（竹北光明六路東二段341號）", mapQuery: "陪你長大小兒科診所 竹北", phone: "03-658-9764", sceneImg: "img/scene-pediatric.png", sceneFit: "contain" },
    { id: "ev-dropoff-1230", date: "2026-12-30", time: "06:30", endTime: "07:30", tz: "TPE", title: "送機 BR198：竹北家 → 桃園 T2", type: "transfer", icon: "car", status: "confirmed", region: "tokyo", location: "新竹縣竹北市光明六路東二段460號（捷寶新世紀）→ 桃園機場第2航站", mapQuery: "Taoyuan International Airport Terminal 2", sceneImg: "img/scene-van.jpg", rowImg: "img/banner-van.jpg", rowStyle: "van", sceneFit: "contain", tips: ["出門前檢查：護照、Visit Japan Web QR、Suica/PASMO、保暖衣物"] },
    { id: "ev-br198", date: "2026-12-30", time: "08:50", endTime: "12:55", tz: "TPE→JST", title: "長榮 BR198 台北 → 東京成田 T1", type: "flight", icon: "plane", status: "confirmed", region: "tokyo", location: "桃園機場 T2 → 成田機場 T1（12:55 JST 抵達）", mapQuery: "Narita International Airport Terminal 1", phone: "+886-2-2501-1999", seatPill: "21J（另2位待確認）", passId: "flight-br198", entryUrl: { label: "🇯🇵 填寫 Visit Japan Web", url: "https://vjw-lp.digital.go.jp/zh-hant/" }, tips: ["😷 上飛機請記得戴口罩", "【入境提醒】抵達日本前請完成 Visit Japan Web（入境審查＋海關申報 QR）", "【跨 PNR 座位提醒】2026/11/07 e-ticket PDF 僅列 Tammy（594PWM · Y 艙）21J；Wayne / Linus（DL9GSQ · B 艙）PDF 未列座位（舊筆記為 21H/21K），請於報到或 App 再確認", "【行李與橘標】B/Y 基本 6 件（各 2 件）＋ Tammy SQ*G +1 ＋ Wayne/Linus 長榮銀卡各 +1 ＝ 理論共 9 件免費托運（單件 23kg），Priority 橘標掛 594PWM", "【報到與登機】桃園 T2 15 號星盟金卡櫃台（18 號銀卡櫃台備援），跨 PNR 併辦與 Zone 1 依現場核驗", "【貴賓室參考】Tammy SQ*G 依星盟規則可攜 1 名同航班同行者進 The STAR（04:30–23:30）；Wayne/Linus 長榮銀卡本人可進 The CLUB（05:30–10:00 / 16:00–21:30，不可攜伴）；實際攜伴規定請以現場為準", "注意：後續 WILLER 巴士每人限帶 1 件大行李箱"] },
    { id: "ev-kuroneko-1230", date: "2026-12-30", time: "13:50", endTime: "14:30", tz: "JST", title: "黑貓滑雪宅急便寄送（成田 T1 → 斑尾高原）", type: "transfer", icon: "package", status: "confirmed", region: "tokyo", location: "成田機場第 1 航廈 1F 入境大廳（黑貓寄件櫃檯，安檢前）", mapQuery: "Narita International Airport Terminal 1", passId: "kuroneko-1230", sceneImg: "img/scene-kuroneko.png", sceneFit: "contain", website: { label: "📦 黑貓預填託運單", url: "https://sp-send.kuronekoyamato.co.jp/" }, tips: ["【收據號碼】5231324066｜離線預填 QR 有效期限：2027年1月23日（土）", "【動線導引】① 12:55 BR198 抵 T1 出關領行李後留在 1F 入境大廳（北翼／南翼皆有黑貓櫃檯）；② 認明 1F 安檢前「発送（寄件）」櫃檯（⚠️ 4F 為領取處勿上樓）；③ 寄完保留追蹤單據，同層步行至 1F 3 號巴士站搭 15:40 WK8207 往池袋。", "【寄件建議】出發前先與 Japan Snowsports 確認代收；雪板須裝專用雪具袋／硬殼箱（三邊總和 200cm、30kg 以內，雪鞋雪衣可併袋寄送）；袋內禁放行動電源、鋰電池與噴霧式雪蠟；現場可索取英文託運單或直接出示下方預填 QR Code。", "【託運單範本（英文／日文）】TO：〒389-2257 長野県飯山市斑尾高原 1101-59 Japan Snowsports（TEL: +81-80-8123-4131）｜FROM：CHEN WEI CHUNG (Wayne) / MIMARU Tokyo Ikebukuro, 2-61-1 Ikebukuro, Toshima-ku, Tokyo (〒171-0014) / Tel: 03-5927-8877（+886-975-537-357）｜送達：2027/01/02 或 2027/01/03 午前中｜品名：Ski Gear, Boots & Wear (No Battery / No Spray)｜記事：Guest: Chen Wayne, Check-in Jan 3 (3 pax)。"] },
    { id: "ev-willer", date: "2026-12-30", time: "15:40", endTime: "17:20", tz: "JST", title: "WILLER 巴士 WK8207：成田 T1 → 池袋西口", type: "transfer", icon: "bus", status: "confirmed", region: "tokyo", location: "成田機場第1航廈 1F 3號巴士站 → 池袋車站西出口 (7)", mapQuery: "Narita Airport Terminal 1 Bus Stop 3", passId: "bus-willer", tips: ["車上無洗手間，上車前務必先去廁所", "上車時請將手機螢幕調至最亮，向司機出示乘車 QR Code", "每人限 1 件大行李箱；逾時未搭自動取消並全額退費（僅限 WILLER 官網預約）"] },
    { id: "ev-mimaru", date: "2026-12-30", time: "17:30", endTime: "1/3", tz: "JST", title: "入住：MIMARU 東京池袋", type: "stay", icon: "hotel", status: "confirmed", region: "tokyo", location: "東京都豊島区池袋 2-61-1（西口步行約 600m / 10分鐘）", mapQuery: "MIMARU Tokyo Ikebukuro", phone: "+81-3-5927-8877", passId: "stay-mimaru", tips: ["One-Bedroom Japanese Apartment（3人）· 飯店 Check-in 15:00 起（依 WK8207 17:20 抵池袋預估 17:30 抵達）/ Out 11:00", "訂位代號 T84DDD460DA5D · 電話 03-5927-8877 · 入住前請核對住客規範 PDF"] },
    { id: "ev-1231-dinner", date: "2026-12-31", time: "18:30", endTime: "20:30", tz: "JST", title: "Dinner with John's：銀座しゃぶ通", type: "dining", icon: "dining", status: "confirmed", region: "tokyo", location: "東京都中央区銀座 6-9-15 鳥繁ビル B1（Ginza Shabu-tsu）", mapQuery: "Ginza Shabu-tsu 6-9-15 Ginza", phone: "+81-3-3573-1657", website: { label: "🌐 銀座しゃぶ通官網", url: "https://shabutsu.com/" }, sceneImg: "img/scene-shabutsu.jpg", rowImg: "img/banner-shabutsu.jpg", rowStyle: "sign", scenePos: "center 50%", tips: ["跨年夜交通人潮多，建議從池袋搭丸之內線至銀座站提早出發"] },
    { id: "ev-0101-dinner", date: "2027-01-01", time: "18:30", endTime: "20:30", tz: "JST", title: "Dinner with Madarao group：大衆すき焼き 北斗", type: "dining", icon: "dining", status: "confirmed", region: "tokyo", location: "東京都中央区銀座 6-2 2F（銀座コリドー店）", mapQuery: "Taishu Sukiyaki Hokuto Ginza Korido", phone: "+81-3-6274-6220", website: { label: "🌐 北斗品牌官網", url: "https://alwayssaisei.co.jp/" }, sceneImg: "img/scene-hokuto.jpg?v=19", rowImg: "img/banner-hokuto.jpg?v=19", rowStyle: "sign", scenePos: "center 28%", tips: ["元旦交通與餐廳營業請預留緩衝時間"] },
    { id: "ev-0102-kuroneko", date: "2027-01-02", time: "", tz: "JST", title: "黑貓宅急便寄送大行李", type: "option", icon: "box", status: "optional", region: "tokyo", location: "ヤマト運輸 豊島池袋営業所（池袋西口）", mapQuery: "ヤマト運輸 豊島池袋営業所", website: { label: "🌐 黑貓宅急便官網", url: "https://www.kuronekoyamato.co.jp/ytc/en/" }, sceneImg: "img/scene-kuroneko.png", sceneFit: "contain", tips: ["若不寄送，1/3 早上建議直接搭 Uber XL 前往東京站"] },
    { id: "ev-0103-to-tokyo-stn", date: "2027-01-03", time: "09:15", endTime: "10:05", tz: "JST", title: "MIMARU 池袋 → 東京站（Uber / 電車）", type: "option", icon: "car", status: "optional", region: "madarao", location: "MIMARU 東京池袋 → 東京站", mapQuery: "Tokyo Station", sceneImg: "img/scene-van.jpg", rowImg: "img/banner-van.jpg", rowStyle: "van", sceneFit: "contain", tips: ["【方案 A · 帶大行李推薦】09:15 飯店叫 Uber XL 直達東京站（約 25–35 分，約 ¥3,500–¥4,800）", "【方案 B · 輕裝】09:10 步行至池袋站搭丸之內線（16分）或 JR 山手線（24分）至東京站（¥210）", "目標最晚 10:05 前抵達東京站北陸新幹線閘口"] },
    { id: "ev-hakutaka-559", date: "2027-01-03", time: "10:33", endTime: "12:17", tz: "JST", title: "北陸新幹線 Hakutaka 559：東京 → 飯山", type: "transfer", icon: "shinkansen", status: "confirmed", region: "madarao", location: "東京站 → 飯山站", mapQuery: "Iiyama Station", seatPill: "10車 4A/4B/4C", passId: "shinkansen-559", tips: ["⚠️ IC 卡尚未綁定（Unregistered），上車前務必綁定 3 張交通 IC 卡", "JR-EAST Eki-net 會員號：411598833 · 預約編號：E06409（10號車 4-A/B/C）", "12:17 抵達飯山站後由 Japan Snowsports 接駁"] },
    { id: "ev-ski-lodge", date: "2027-01-03", time: "12:30", endTime: "1/8", tz: "JST", title: "斑尾滑雪：Japan Snowsports", type: "ski", icon: "ski", status: "confirmed", region: "madarao", location: "〒389-2257 長野県飯山市斑尾高原 1101-59", mapQuery: "Japan Snowsports Madarao", phone: "+81-80-8123-4131", website: { label: "🎿 雪具租借預約（Chill Ski）", url: "https://www.chill.ski/bookings" }, passId: "stay-ski", tips: ["Deluxe 3 Persons（5 晚）＋ 2 堂 4 小時滑雪課 ＋ 飯山來回接駁（#01936 已付清 ¥335,000）", "加購全天滑雪課 Full Day Ski Lesson × 1（#02113 已付清 ¥63,000，原價 ¥70,000 享 9 折）", "單據核對：#01936（已付清）、#02113（已付清）、Square #02126（⚠️ 本機無收據檔，請人工確認 Gmail / Square 付款連結與期限狀態）", "【入住與早餐】Check-in 14:00（飯山站接駁 ¥4,500 單程／¥7,500 來回）· 早餐 07:00–09:00", "【雪場免費接駁】每班上限 7 人需大廳登記（步行約 9 分鐘）：去程 08:00 / 08:15 / 08:30 / 08:45 · 回程 15:45 / 16:00 / 16:15 / 16:30", "【重要提醒】斑尾無超商與 ATM，優惠雪票須付現金（住滿 5 晚享課程／嚮導／晚餐 9 折）；雪具租借：https://www.chill.ski/bookings", "【館內設施與開瓶費】公用冰箱／微波爐／烤麵包機；自帶酒開瓶費 ¥1,000/人/日 或 ¥1,500/瓶（6 道式晚餐禁用）"] },
    { id: "ev-hakutaka-560", date: "2027-01-08", time: "12:13", endTime: "13:52", tz: "JST", title: "北陸新幹線 Hakutaka 560：飯山 → 東京", type: "transfer", icon: "shinkansen", status: "confirmed", region: "madarao", location: "飯山站 → 東京站（由 Japan Snowsports 接駁至飯山站）", mapQuery: "Tokyo Station", seatPill: "5車 15A/15B/15C", passId: "shinkansen-560", tips: ["⚠️ IC 卡尚未綁定（Unregistered），上車前務必綁定 3 張交通 IC 卡", "JR-EAST Eki-net 會員號：411598833 · 預約編號：E66043（5號車 15-A/B/C）"] },
    { id: "ev-nex-return", date: "2027-01-08", time: "14:30", endTime: "16:30", tz: "JST", title: "N'EX 成田特快：東京站 → 成田機場 T1", type: "transfer", icon: "shinkansen", status: "confirmed", region: "madarao", location: "東京站 → 成田機場第1航廈", mapQuery: "Narita International Airport Terminal 1", website: { label: "🌐 JR N'EX 官網", url: "https://www.jreast.co.jp/multi/zh-CHT/nex/" }, sceneImg: "img/scene-nex.jpg", scenePos: "center 48%", tips: ["車程約 60–70 分鐘，建議 16:30–17:00 前抵達成田 T1"] },
    { id: "ev-br195", date: "2027-01-08", time: "20:20", endTime: "23:25", tz: "JST→TPE", title: "長榮 BR195 東京成田 T1 → 桃園 T2", type: "flight", icon: "plane", status: "confirmed", region: "madarao", location: "成田機場 T1 → 桃園機場 T2（23:25 TPE 抵達）", mapQuery: "Taoyuan International Airport Terminal 2", phone: "+886-2-2501-1999", seatPill: "22G / 21J / 21K", passId: "flight-br195", tips: ["😷 上飛機請記得戴口罩", "【跨 PNR 座位提醒】Tammy（594PWM · B 艙）22G｜Wayne（DL9GSQ · B 艙）21J｜Linus（DL9GSQ · B 艙）21K", "【行李與橘標】B 艙基本 6 件（各 2 件）＋ Tammy SQ*G +1 ＋ Wayne/Linus 長榮銀卡各 +1 ＝ 理論共 9 件免費托運（單件 23kg），Priority 橘標掛 594PWM", "【報到與安檢】成田 T1 南翼星盟金卡櫃台 ＋ Gold Track（跨 PNR 併辦與攜伴依現場核驗）", "【貴賓室參考】Tammy SQ*G 依星盟規則可攜 1 名同航班同行者進 United Club（3F 31 號門旁）或 ANA Lounge（第 5 衛星樓 4F 51 號門旁）；外站成田 T1 無長榮銀卡貴賓室"] },
    { id: "ev-pickup-0108", date: "2027-01-08", time: "23:25", endTime: "00:30", tz: "TPE", title: "接機 BR195：桃園 T2 → 竹北家", type: "transfer", icon: "car", status: "confirmed", region: "tw", location: "桃園機場 T2 → 竹北市光明六路東二段460號（捷寶新世紀）", mapQuery: "新竹縣竹北市光明六路東二段460號", sceneImg: "img/scene-van.jpg", rowImg: "img/banner-van.jpg", rowStyle: "van", sceneFit: "contain" },
    { id: "ev-0109-clinic", date: "2027-01-09", time: "全天", tz: "TPE", title: "寶吉成長科門診", type: "medical", icon: "hospital", status: "confirmed", region: "tw", location: "陪你長大小兒科診所（竹北光明六路東二段341號）", mapQuery: "陪你長大小兒科診所 竹北", phone: "03-658-9764", sceneImg: "img/scene-pediatric.png", sceneFit: "contain", tips: ["備註：可能施打抑制針（同步自 family 行事曆）"] },
    { id: "ev-dropoff-0110", date: "2027-01-10", time: "07:00", endTime: "08:00", tz: "TPE", title: "送機 BR215：竹北家 → 桃園 T2", type: "transfer", icon: "car", status: "confirmed", region: "tw", location: "竹北市光明六路東二段460號（捷寶新世紀）→ 桃園機場第2航站", mapQuery: "Taoyuan International Airport Terminal 2", sceneImg: "img/scene-van.jpg", rowImg: "img/banner-van.jpg", rowStyle: "van", sceneFit: "contain" },
    { id: "ev-br215", date: "2027-01-10", time: "09:35", endTime: "14:30", tz: "TPE→SIN", title: "長榮 BR215 台北 → 新加坡", type: "flight", icon: "plane", status: "confirmed", region: "tw", location: "桃園機場 T2 → 新加坡樟宜機場 T3", mapQuery: "Singapore Changi Airport Terminal 3", phone: "+886-2-2501-1999", seatPill: "46H / 46J / 46K", passId: "flight-br215", entryUrl: { label: "🇸🇬 填寫 SG Arrival Card", url: "https://eservices.ica.gov.sg/sgarrivalcard/" }, tips: ["😷 上飛機請記得戴口罩", "【入境提醒】請於抵達新加坡前 3 天內（1/8–1/10）填寫 SG Arrival Card 電子入境卡", "【跨 PNR 座位】Tammy（594PWM · B 艙）46H｜Wayne（DL9GSQ · B 艙）46J｜Linus（DL9GSQ · B 艙）46K", "【行李與橘標】B 艙基本 6 件（各 2 件）＋ Tammy SQ*G +1 ＋ Wayne/Linus 長榮銀卡各 +1 ＝ 理論共 9 件免費托運（單件 23kg），Priority 橘標掛 594PWM", "【報到與貴賓室】桃園 T2 15 號星盟金卡櫃台（18 號銀卡備援）；Tammy SQ*G 依規則可攜 1 名同航班同行者進 The STAR、Wayne/Linus 銀卡本人可進 The CLUB（不可攜伴）；實際攜伴與 Zone 1 登機依現場核驗"] }
  ],

  passes: [
    {
      id: "flight-br226", step: "01", date: "2026-12-19", dateLabel: "12/19 (六) 13:15",
      category: "flight", brand: "eva", brandName: "EVA AIR 長榮航空", badge: "BR226",
      bgImg: "img/pass-eva.jpg?v=19", rowImg: "img/banner-eva.jpg?v=19", rowStyle: "eva", bgRatio: "2.33/1", bgPos: "center 50%",
      title: "新加坡 T3 → 桃園 T2", subtitle: "12/19 (六) 13:15 – 17:50 · 4h35m",
      summary: "座位 67J / 46J / 46K · 理論共 9 件托運 · 跨 PNR",
      details: [
        ["✈️ 報到櫃台", "新加坡樟宜 T3 · 2F 出境大廳 Row 8（起飛前約 2.5 小時開櫃）"],
        ["🎫 跨 PNR・Tammy（594PWM）", "Y 艙（YSGW）· 座位 67J · 票號 695 2466751926 · PDF 基本 2PC（FFP: 3309852140；報到須出示 SQ*G 8845818357）"],
        ["🎫 跨 PNR・Wayne（DL9GSQ）", "B 艙（BSG）· 座位 46J · 票號 695 2466533483 · PDF 基本 2PC（長榮銀卡 3320520361 +1）"],
        ["🎫 跨 PNR・Linus（DL9GSQ）", "B 艙（BSG）· 座位 46K · 票號 695 2466533484 · PDF 基本 2PC（長榮銀卡 3330261712 +1）"],
        ["🧳 行李件數計算式", "B/Y 基本 6 件（各 2 件）＋ SQ*G 1 件 ＋ 長榮銀卡 2 件 ＝ 理論共 9 件免費托運（單件 23kg；實際併辦與攜伴依現場核驗）"],
        ["接機資訊", "17:50 桃園 T2 接機 → 竹北家（司機劉騰驤 0953-100134 · 車號 RFT-1981 黑賓士 VITO）"]
      ],
      copyRefs: [
        { label: "DL9GSQ (Wayne/Linus)", val: "DL9GSQ" },
        { label: "594PWM (Tammy)", val: "594PWM" }
      ],
      links: [
        { label: "🗺️ 報到櫃台平面圖 (樟宜T3)", url: "docs/map-changi-t3.html", primary: true, top: true },
        { label: "📄 Wayne 機票 PDF", url: "docs/eva-eticket-wayne-DL9GSQ.pdf" },
        { label: "📄 Linus 機票 PDF", url: "docs/eva-eticket-linus-DL9GSQ.pdf" },
        { label: "📄 Tammy 機票 PDF", url: "docs/eva-eticket-tammy-594PWM.pdf" },
        { label: "🌐 長榮官網", url: "https://www.evaair.com/zh-tw/index.html" }
      ]
    },
    {
      id: "stay-kh", step: "02", date: "2026-12-21", dateLabel: "12/21 – 12/23",
      category: "stay", brand: "citysuites", brandName: "City Suites 城市商旅",
      logoImg: "img/logo-citysuites.png", bgImg: "img/pass-kaohsiung.jpg",
      badge: "高雄真愛館", title: "城市商旅 高雄真愛館（2晚）",
      subtitle: "12/21 (一) – 12/23 (三) · Hotels.com 73602686640610",
      summary: "港景雙人房 · 含免費早餐 · 已付清 NT$8,056.56",
      details: [
        ["行程編號", "Hotels.com 73602686640610"],
        ["入住 / 退房", "12/21 15:00 入住 ／ 12/23 11:00 退房"],
        ["房型與餐食", "港景雙人房（2 晚）· 含免費早餐"],
        ["地址", "高雄市鹽埕區大義街 1 號"],
        ["旅客姓名", "Lin Tammy（已於 2026/12/02 付清 NT$8,056.56）"]
      ],
      copyRefs: [{ label: "73602686640610", val: "73602686640610" }],
      links: [
        { label: "📄 訂房確認收據", url: "docs/citysuites-receipt-73602686640610.html", primary: true },
        { label: "🌐 城市商旅官網", url: "https://www.citysuites.com.tw/zh-tw" },
        { label: "Google 地圖", url: "https://www.google.com/maps/search/?api=1&query=城市商旅+高雄真愛館" }
      ]
    },
    {
      id: "flight-br198", step: "03", date: "2026-12-30", dateLabel: "12/30 (三) 08:50",
      category: "flight", brand: "eva", brandName: "EVA AIR 長榮航空", badge: "BR198",
      bgImg: "img/pass-eva.jpg?v=19", rowImg: "img/banner-eva.jpg?v=19", rowStyle: "eva", bgRatio: "2.33/1", bgPos: "center 50%",
      title: "桃園 T2 → 東京成田 T1", subtitle: "12/30 (三) 08:50 – 12:55 JST · 3h05m",
      summary: "座位 21J（另2位待確認）· 理論 9 件托運 · 跨 PNR",
      details: [
        ["🎫 跨 PNR・Tammy（594PWM）", "Y 艙（YSGW）· 座位 21J · 票號 695 2466751926 · FFP 3309852140（SQ*G: 8845818357）· PDF 基本 2PC"],
        ["🎫 跨 PNR・Wayne（DL9GSQ）", "B 艙（BSG）· 座位：PDF 未列（待確認）· 票號 695 2466533483 · BR 銀卡 3320520361 · PDF 基本 2PC"],
        ["🎫 跨 PNR・Linus（DL9GSQ）", "B 艙（BSG）· 座位：PDF 未列（待確認）· 票號 695 2466533484 · BR 銀卡 3330261712 · PDF 基本 2PC"],
        ["🧳 行李件數計算式", "B/Y 基本 6 件（各 2 件）＋ Tammy SQ*G +1 ＋ Wayne 銀卡 +1 ＋ Linus 銀卡 +1 ＝ 理論共 9 件免費托運（單件 23kg）；Priority 橘標掛 594PWM"],
        ["✈️ 報到與通關", "桃園 T2 · 15 號星盟金卡櫃台（18 號銀卡櫃台備援）；跨 PNR 併辦與 Zone 1 登機依現場核驗"],
        ["🛋️ 貴賓室參考", "Tammy SQ*G 依星盟規則可攜 1 名同航班同行者進 The STAR（04:30–23:30）｜Wayne/Linus 長榮銀卡本人限進 The CLUB（05:30–10:00 / 16:00–21:30，不可攜伴）；實際攜伴規定請以現場為準"],
        ["💳 長榮銀卡註記", "Wayne（BR 3320520361）與 Linus（BR 3330261712）：搭乘長榮營運航班享額外 +1 件免費托運、優先登機、訂位優先候補、起飛前 48 小時免費選取部分特選座位、額外 25% 獎勵哩程。貴賓室：桃園 T2 本人可進長榮 The CLUB（不可攜伴）；外站成田 T1 無銀卡貴賓室。"],
        ["入境手續與送機", "06:30 AM 竹北家出發；抵達前填妥 Visit Japan Web（入境審查＋海關申報 QR）"]
      ],
      copyRefs: [
        { label: "DL9GSQ (Wayne/Linus)", val: "DL9GSQ" },
        { label: "594PWM (Tammy)", val: "594PWM" }
      ],
      links: [
        { label: "🗺️ 報到櫃台平面圖 (桃園T2)", url: "docs/map-tpe-t2.html", primary: true, top: true },
        { label: "📄 Wayne 機票 PDF", url: "docs/eva-eticket-wayne-DL9GSQ.pdf" },
        { label: "📄 Linus 機票 PDF", url: "docs/eva-eticket-linus-DL9GSQ.pdf" },
        { label: "📄 Tammy 機票 PDF", url: "docs/eva-eticket-tammy-594PWM.pdf" },
        { label: "🌐 長榮官網", url: "https://www.evaair.com/zh-tw/index.html" }
      ]
    },
    {
      id: "kuroneko-1230", step: "03B", date: "2026-12-30", dateLabel: "12/30 (三) 13:50",
      category: "transport", brand: "kuroneko", brandName: "YAMATO 黑貓宅急便", badge: "寄件 QR 碼",
      bgImg: "img/scene-kuroneko.png", bgPos: "center 50%",
      title: "黑貓滑雪宅急便：成田 T1 → 斑尾高原", subtitle: "12/30 (三) 13:50 – 14:30 JST · 有效至 2027/01/23",
      summary: "1F 入境大廳「発送」櫃檯出示 QR · 收據 5231324066",
      qrImage: "./assets/kuroneko-1230-qr.jpg",
      details: [
        ["收據號碼", "5231324066（寄件完成請保留追蹤單據）"],
        ["QR Code 有效期限", "2027年1月23日（土）｜已預快取可離線出示"],
        ["寄件櫃檯", "成田 T1 1F 入境大廳「発送（寄件）」櫃檯（安檢前；⚠️ 4F 為領取處）"],
        ["收件處 (TO)", "〒389-2257 長野県飯山市斑尾高原 1101-59 Japan Snowsports（TEL: +81-80-8123-4131）"],
        ["寄件處 (FROM)", "CHEN WEI CHUNG (Wayne) · MIMARU Tokyo Ikebukuro 〒171-0014 · Tel: 03-5927-8877"],
        ["品名與送達日", "Ski Gear, Boots & Wear (No Battery / No Spray) · 送達：2027/01/02 或 01/03 午前中"]
      ],
      copyRefs: [{ label: "5231324066", val: "5231324066" }],
      links: [
        { label: "📄 黑貓 QR Code 截圖", url: "assets/kuroneko-1230-qr.jpg", primary: true, top: true },
        { label: "📦 黑貓預填網站", url: "https://sp-send.kuronekoyamato.co.jp/" }
      ]
    },
    {
      id: "bus-willer", step: "04", date: "2026-12-30", dateLabel: "12/30 (三) 15:40",
      category: "transport", brand: "willer", brandName: "WILLER EXPRESS", badge: "現場亮碼 QR",
      bgImg: "img/pass-willer.jpg?v=19", rowImg: "img/banner-willer.jpg", bgPos: "center 52%",
      title: "WK8207 成田 T1 → 池袋西口", subtitle: "12/30 (三) 15:40 – 17:20 JST · 預約 45188422",
      summary: "3 位大人 · 每人 1 件行李 · 已付 ¥5,700",
      qrImage: "./assets/wk8207-qr.png",
      details: [
        ["乘車地點", "成田機場第 1 候機樓 1F 3 號巴士站"],
        ["下車地點", "池袋車站西出口 (7)"],
        ["預約編號", "45188422（WEB 優惠方案 · 12/20 變更後確認書）"],
        ["重要提醒", "車上無洗手間，請先上廁所；出示 QR 請調最亮"]
      ],
      copyRefs: [{ label: "45188422", val: "45188422" }],
      links: [
        { label: "📄 預約確認書 PDF", url: "docs/willer-confirmation-45188422.pdf" },
        { label: "🌐 WILLER 官網", url: "https://willer-travel.com/en/bus_search/tokyo/all/chiba/narita_airport/" },
        { label: "成田 T1 巴士站地圖", url: "https://www.google.com/maps/search/?api=1&query=Narita+Airport+Terminal+1+Bus+Stop+3" }
      ]
    },
    {
      id: "stay-mimaru", step: "05", date: "2026-12-30", dateLabel: "12/30 – 01/03",
      category: "stay", brand: "mimaru", brandName: "MIMARU TOKYO", badge: "東京池袋 4晚",
      bgImg: "img/pass-mimaru.jpg",
      title: "MIMARU Tokyo Ikebukuro", subtitle: "12/30 – 1/3 · 訂位代號 T84DDD460DA5D",
      summary: "One-Bedroom Japanese Apt · 3 位大人",
      bigCard: {
        role: "🚕 計程車司機 / 🏨 飯店櫃檯（中・日・英）",
        jpPrompt: "運転手さん、ここまでお願いします。",
        zhPrompt: "請帶我們前往這間飯店（或辦理入住）：",
        enPrompt: "Please take us to this hotel / Check-in:",
        mainName: "MIMARU 東京 池袋 (MIMARU Tokyo Ikebukuro)",
        jpAddress: "〒171-0014 東京都豊島区池袋 2-61-1",
        enAddress: "2-61-1 Ikebukuro, Toshima-ku, Tokyo",
        tel: "03-5927-8877",
        refLine: "予約番号 / 訂位代號 / Booking: T84DDD460DA5D (Tammy Lin · 3 Adults)"
      },
      details: [
        ["Check-in / Out", "15:00 入住 ／ 11:00 退房"],
        ["日文地址", "東京都豊島区池袋 2-61-1"],
        ["飯店電話", "+81-3-5927-8877（03-5927-8877）"],
        ["住客規範提醒", "入住前請核對住客規範 PDF 與官方預約確認頁"],
        ["預訂姓名", "Tammy Lin（已付清 SGD 2,897.78）"]
      ],
      copyRefs: [{ label: "T84DDD460DA5D", val: "T84DDD460DA5D" }],
      links: [
        { label: "📄 訂房確認單 PDF", url: "docs/mimaru-confirmation-T84DDD460DA5D.pdf" },
        { label: "📋 住客規範 PDF", url: "https://mimaruhotels.com/manual/usage_policy_new.pdf" },
        { label: "📄 官方預約確認頁", url: "https://booking.mimaruhotels.com/reservation/confirmation/T84DDD460DA5D?bypass_token=21f5fc02-2a30-4c4e-91e6-ce5ffa8fc8d5&code=c35d4f4d-560f-4743-a99d-c46ff446027d&hotel_id=3608&uri=https%3A%2F%2Fconcierge.tripla.ai" },
        { label: "🌐 MIMARU 官網", url: "https://mimaruhotels.com/jp/hotel/ikebukuro/" }
      ]
    },
    {
      id: "shinkansen-559", step: "06", date: "2027-01-03", dateLabel: "01/03 (日) 10:33",
      category: "transport", brand: "jr", brandName: "JR 北陸新幹線", badge: "Hakutaka 559",
      bgImg: "img/pass-shinkansen.jpg", rowImg: "img/banner-shinkansen.jpg", bgPos: "center 58%",
      title: "東京 → 飯山（e-ticket）", subtitle: "1/3 (日) 10:33 – 12:17 JST · E06409",
      summary: "10 號車 4-A / 4-B / 4-C · 需綁定 IC 卡",
      bigCard: {
        role: "🚄 車站人員專用大字卡（中・日・英）",
        jpPrompt: "北陸新幹線（えきねっと eチケット）の乗車について確認したいです。",
        zhPrompt: "我們要搭乘北陸新幹線電子票（需確認 IC 卡綁定或月台）：",
        enPrompt: "Hokuriku Shinkansen e-ticket inquiry (IC card / Platform):",
        mainName: "はくたか 559 号（東京 10:33 → 飯山 12:17）",
        jpAddress: "10号車 4-A・4-B・4-C（大人3名）",
        enAddress: "Car 10, Seats 4-A / 4-B / 4-C (3 Adults)",
        tel: "予約番号 / 訂位代號 / Ref: E06409",
        refLine: "ICカード紐付け確認 / 確認交通卡綁定 / IC Card Binding Check"
      },
      details: [
        ["IC 卡綁定狀態", "⚠️ IC 卡尚未綁定（Unregistered），上車前務必綁定 3 張交通 IC 卡"],
        ["Eki-net / 訂位編號", "JR-EAST Eki-net 411598833 ｜ 訂位編號 E06409（已付清 ¥27,270）"],
        ["車廂座位", "10 號車 4-A、4-B、4-C（共 3 張票，需逐一綁定西瓜卡）"],
        ["乘車方式", "點擊下方「登記西瓜卡」前往 JR-EAST 綁定 3 張 Suica / PASMO"],
        ["抵達接駁", "12:17 抵達飯山站，Japan Snowsports 接駁"]
      ],
      copyRefs: [{ label: "E06409", val: "E06409" }, { label: "Eki-net 411598833", val: "411598833" }],
      links: [
        { label: "📄 訂票收據 (E06409)", url: "docs/shinkansen-receipt-E06409.html" },
        { label: "💳 登記西瓜卡（東京→飯山）", url: "https://www.eki-net.com/jreast-train-reservation/reserve/wb/ApplicationHistoryDetails/GoToMail?pnrref=qCbkGQBhAZ2RtserYjVFww%3D%3D&jiukeno=&yaukeno=&stday_y=JrwBqhEykJCLpKHqDwe7PQ%3D%3D&stday_m=QPap3qzZoLcK%2BEby7m3smg%3D%3D&stday_d=DYMUi1MfipMmb5gCUL6Qug%3D%3D&rsvjunno=", primary: true },
        { label: "東京站地圖", url: "https://www.google.com/maps/search/?api=1&query=Tokyo+Station" }
      ]
    },
    {
      id: "stay-ski", step: "07", date: "2027-01-03", dateLabel: "01/03 – 01/08",
      category: "stay", brand: "snowsports", brandName: "JAPAN SNOWSPORTS", badge: "斑尾滑雪 5晚",
      bgImg: "img/bg-ski.jpg", bgRatio: "2.35/1", bgPos: "74% 46%",
      title: "Stay & Learn（含 2 堂滑雪課）", subtitle: "1/3 – 1/8 · Invoice #01936 / #02113",
      summary: "Deluxe 3人房 + 2×4hr 滑雪課 + 飯山來回接駁",
      bigCard: {
        role: "🚕 司機 / ⛷️ 雪場旅宿大字卡（中・日・英）",
        jpPrompt: "運転手さん、ここまでお願いします。",
        zhPrompt: "請帶我們前往斑尾高原 Japan Snowsports（或寄送行李）：",
        enPrompt: "Please take us to Japan Snowsports (Madarao):",
        mainName: "合同会社 Japan Snowsports",
        jpAddress: "〒949-2223 新潟県妙高市樽本 1101-59",
        enAddress: "1101-59 Tarumoto, Myoko, Niigata 949-2223",
        tel: "080-8123-4131",
        refLine: "Invoice #01936 & #02113 · Chen Wayne (1/3–1/8 · 3 Guests)"
      },
      details: [
        ["住宿與課程 (#01936)", "Deluxe 3 Persons × 5 晚、4 Hour Ski Lesson × 2、Shuttle Iiyama Return × 1 · 已付清 ¥335,000（2026/04/19 Visa 2302）"],
        ["加購全天課 (#02113)", "Full Day Ski Lesson × 1 · 已付清 ¥63,000（原價 ¥70,000 享 9 折；2026/12/26 Visa 1503）"],
        ["Square #02126 核對", "⚠️ 本機無 #02126 收據檔案，仍待人工確認 Gmail / Square 付款連結與期限狀態"],
        ["入住與早餐", "Check-in 14:00（飯山站接駁 ¥4,500 單程／¥7,500 來回）· 早餐 07:00–09:00"],
        ["雪場免費接駁", "每班上限 7 人需大廳登記（步行約 9 分鐘）：去程 08:00/08:15/08:30/08:45 · 回程 15:45/16:00/16:15/16:30"],
        ["重要提醒（現金）", "斑尾無超商與 ATM，優惠雪票須付現金（住滿 5 晚享課程／嚮導／晚餐 9 折）"],
        ["館內設施與開瓶費", "公用冰箱／微波爐／烤麵包機；自帶酒開瓶費 ¥1,000/人/日 或 ¥1,500/瓶（6 道式晚餐禁用）"],
        ["聯絡電話", "+81-80-8123-4131"],
        ["地址", "〒389-2257 長野県飯山市斑尾高原 1101-59"]
      ],
      links: [
        { label: "📄 付款收據 PDF (#01936)", url: "docs/snowsports-invoice-01936.pdf", primary: true },
        { label: "📄 教練費收據 PDF (#02113)", url: "docs/snowsports-lesson-payment-02113.pdf", primary: true },
        { label: "🎿 雪具租借預約（Chill Ski）", url: "https://www.chill.ski/bookings" },
        { label: "🌨️ Snow-Forecast 斑尾雪況預報", url: "https://www.snow-forecast.com/resorts/Madarao-Kogen/6day/mid", snow: true },
        { label: "❄️ 斑尾雪況官網", url: "https://www.madarao.jp/ski", snow: true },
        { label: "🌐 Japan Snowsports 官網", url: "https://www.japansnowsports.com/" }
      ]
    },
    {
      id: "shinkansen-560", step: "08", date: "2027-01-08", dateLabel: "01/08 (五) 12:13",
      category: "transport", brand: "jr", brandName: "JR 北陸新幹線", badge: "Hakutaka 560",
      bgImg: "img/pass-shinkansen.jpg", rowImg: "img/banner-shinkansen.jpg", bgPos: "center 58%",
      title: "飯山 → 東京（e-ticket）", subtitle: "1/8 (五) 12:13 – 13:52 JST · E66043",
      summary: "5 號車 15-A / 15-B / 15-C · 轉 N'EX 往成田",
      bigCard: {
        role: "🚄 車站人員專用大字卡（中・日・英）",
        jpPrompt: "北陸新幹線（えきねっと eチケット）の乗車について確認したいです。",
        zhPrompt: "我們要搭乘北陸新幹線電子票回東京（確認 IC 卡綁定）：",
        enPrompt: "Hokuriku Shinkansen e-ticket to Tokyo:",
        mainName: "はくたか 560 号（飯山 12:13 → 東京 13:52）",
        jpAddress: "5号車 15-A・15-B・15-C（大人3名）",
        enAddress: "Car 5, Seats 15-A / 15-B / 15-C (3 Adults)",
        tel: "予約番号 / 訂位代號 / Ref: E66043",
        refLine: "東京駅で成田エクスプレス(N'EX)へ乗り換え / Transfer to N'EX"
      },
      details: [
        ["IC 卡綁定狀態", "⚠️ IC 卡尚未綁定（Unregistered），上車前務必綁定 3 張交通 IC 卡"],
        ["Eki-net / 訂位編號", "JR-EAST Eki-net 411598833 ｜ 訂位編號 E66043（已付清 ¥26,070）"],
        ["車廂座位", "5 號車 15-A、15-B、15-C（共 3 張票，需逐一綁定西瓜卡）"],
        ["乘車方式", "點擊下方「登記西瓜卡」前往 JR-EAST 綁定 3 張 Suica / PASMO"],
        ["後續轉乘", "東京站轉乘 N'EX 成田特快往成田 T1（約 60–70 分鐘）"]
      ],
      copyRefs: [{ label: "E66043", val: "E66043" }, { label: "Eki-net 411598833", val: "411598833" }],
      links: [
        { label: "📄 訂票收據 (E66043)", url: "docs/shinkansen-receipt-E66043.html" },
        { label: "💳 登記西瓜卡（飯山→東京）", url: "https://www.eki-net.com/jreast-train-reservation/reserve/wb/ApplicationHistoryDetails/GoToMail?pnrref=9xSI6tbHaZE%2FCyAUyRtXlw%3D%3D&jiukeno=&yaukeno=&stday_y=JrwBqhEykJCLpKHqDwe7PQ%3D%3D&stday_m=QPap3qzZoLcK%2BEby7m3smg%3D%3D&stday_d=sDB5s8I0h%2BsC5laS0a0Q7g%3D%3D&rsvjunno=", primary: true },
        { label: "飯山站地圖", url: "https://www.google.com/maps/search/?api=1&query=Iiyama+Station" }
      ]
    },
    {
      id: "flight-br195", step: "09", date: "2027-01-08", dateLabel: "01/08 (五) 20:20",
      category: "flight", brand: "eva", brandName: "EVA AIR 長榮航空", badge: "BR195",
      bgImg: "img/pass-eva.jpg?v=19", rowImg: "img/banner-eva.jpg?v=19", rowStyle: "eva", bgRatio: "2.33/1", bgPos: "center 50%",
      title: "東京成田 T1 → 桃園 T2", subtitle: "1/8 (五) 20:20 JST – 23:25 TPE · 4h05m",
      summary: "座位 22G / 21J / 21K · 理論 9 件托運 · 跨 PNR",
      details: [
        ["🎫 跨 PNR・Tammy（594PWM）", "B 艙（BSGW）· 座位 22G · 票號 695 2466751926 · FFP 3309852140（SQ*G: 8845818357）· PDF 基本 2PC"],
        ["🎫 跨 PNR・Wayne（DL9GSQ）", "B 艙（BSG）· 座位 21J · 票號 695 2466533483 · BR 銀卡 3320520361 · PDF 基本 2PC"],
        ["🎫 跨 PNR・Linus（DL9GSQ）", "B 艙（BSG）· 座位 21K · 票號 695 2466533484 · BR 銀卡 3330261712 · PDF 基本 2PC"],
        ["🧳 行李件數計算式", "B 艙基本 6 件（各 2 件）＋ Tammy SQ*G +1 ＋ Wayne 銀卡 +1 ＋ Linus 銀卡 +1 ＝ 理論共 9 件免費托運（單件 23kg）；Priority 橘標掛 594PWM"],
        ["✈️ 報到與通關", "成田 T1 · 南翼星盟金卡櫃台 ＋ Star Alliance Gold Track 優先安檢通道（起飛前 60 分鐘 19:20 關櫃；跨 PNR 併辦與攜伴依現場核驗）"],
        ["🛋️ 貴賓室參考", "Tammy SQ*G 依星盟規則可攜 1 名同航班同行者進 United Club（3F 31 號門旁）或 ANA Lounge（第 5 衛星樓 4F 51 號門旁）；外站成田 T1 無長榮銀卡貴賓室"],
        ["💳 長榮銀卡註記", "Wayne（BR 3320520361）與 Linus（BR 3330261712）：搭乘長榮營運航班享額外 +1 件免費托運、優先登機、訂位優先候補、起飛前 48 小時免費選取部分特選座位、額外 25% 獎勵哩程。貴賓室：桃園 T2 本人可進長榮 The CLUB（不可攜伴）；外站成田 T1 無銀卡貴賓室。"],
        ["接機資訊", "23:25 桃園 T2 接機 → 竹北家"]
      ],
      copyRefs: [
        { label: "DL9GSQ (Wayne/Linus)", val: "DL9GSQ" },
        { label: "594PWM (Tammy)", val: "594PWM" }
      ],
      links: [
        { label: "🗺️ 報到櫃台平面圖 (成田T1)", url: "docs/map-nrt-t1.html", primary: true, top: true },
        { label: "📄 Wayne 機票 PDF", url: "docs/eva-eticket-wayne-DL9GSQ.pdf" },
        { label: "📄 Linus 機票 PDF", url: "docs/eva-eticket-linus-DL9GSQ.pdf" },
        { label: "📄 Tammy 機票 PDF", url: "docs/eva-eticket-tammy-594PWM.pdf" },
        { label: "🌐 長榮官網", url: "https://www.evaair.com/zh-tw/index.html" }
      ]
    },
    {
      id: "flight-br215", step: "10", date: "2027-01-10", dateLabel: "01/10 (日) 09:35",
      category: "flight", brand: "eva", brandName: "EVA AIR 長榮航空", badge: "BR215",
      bgImg: "img/pass-eva.jpg?v=19", rowImg: "img/banner-eva.jpg?v=19", rowStyle: "eva", bgRatio: "2.33/1", bgPos: "center 50%",
      title: "桃園 T2 → 新加坡 T3", subtitle: "1/10 (日) 09:35 – 14:30 · 4h55m",
      summary: "座位 46H / 46J / 46K · 理論 9 件托運 · 跨 PNR",
      details: [
        ["🎫 跨 PNR・Tammy（594PWM）", "B 艙（BSGW）· 座位 46H · 票號 695 2466751926 · FFP 3309852140（SQ*G: 8845818357）· PDF 基本 2PC"],
        ["🎫 跨 PNR・Wayne（DL9GSQ）", "B 艙（BSG）· 座位 46J · 票號 695 2466533483 · BR 銀卡 3320520361 · PDF 基本 2PC"],
        ["🎫 跨 PNR・Linus（DL9GSQ）", "B 艙（BSG）· 座位 46K · 票號 695 2466533484 · BR 銀卡 3330261712 · PDF 基本 2PC"],
        ["🧳 行李件數計算式", "B 艙基本 6 件（各 2 件）＋ Tammy SQ*G +1 ＋ Wayne 銀卡 +1 ＋ Linus 銀卡 +1 ＝ 理論共 9 件免費托運（單件 23kg）；Priority 橘標掛 594PWM"],
        ["✈️ 報到與通關", "桃園 T2 · 15 號星盟金卡櫃台（18 號銀卡櫃台備援）；跨 PNR 併辦與 Zone 1 登機依現場核驗"],
        ["🛋️ 貴賓室參考", "Tammy SQ*G 依星盟規則可攜 1 名同航班同行者進 The STAR（04:30–23:30）｜Wayne/Linus 長榮銀卡本人限進 The CLUB（05:30–10:00 / 16:00–21:30，不可攜伴）；實際攜伴規定請以現場為準"],
        ["💳 長榮銀卡註記", "Wayne（BR 3320520361）與 Linus（BR 3330261712）：搭乘長榮營運航班享額外 +1 件免費托運、優先登機、訂位優先候補、起飛前 48 小時免費選取部分特選座位、額外 25% 獎勵哩程。貴賓室：桃園 T2 本人可進長榮 The CLUB（不可攜伴）；外站成田 T1 無銀卡貴賓室。"],
        ["入境手續與送機", "07:00 AM 竹北家出發；抵達新加坡前 3 天內填寫 SG Arrival Card"]
      ],
      copyRefs: [
        { label: "DL9GSQ (Wayne/Linus)", val: "DL9GSQ" },
        { label: "594PWM (Tammy)", val: "594PWM" }
      ],
      links: [
        { label: "🗺️ 報到櫃台平面圖 (桃園T2)", url: "docs/map-tpe-t2.html", primary: true, top: true },
        { label: "📄 Wayne 機票 PDF", url: "docs/eva-eticket-wayne-DL9GSQ.pdf" },
        { label: "📄 Linus 機票 PDF", url: "docs/eva-eticket-linus-DL9GSQ.pdf" },
        { label: "📄 Tammy 機票 PDF", url: "docs/eva-eticket-tammy-594PWM.pdf" },
        { label: "🌐 長榮官網", url: "https://www.evaair.com/zh-tw/index.html" }
      ]
    }
  ],

  /* Full Original Google Sites Details (Intro + Exact Route from MIMARU + Advice + Phone/Hours) */
  explore: [
    {
      id: "tl-borderless", cat: "teamlab", areaLabel: "麻布台之丘", lat: 35.6612, lon: 139.7405,
      name: "teamLab Borderless（麻布台之丘）", score: "必訪", meta: "神谷町站 5 號出口步行 2 分",
      address: "東京都港区麻布台1-2-4 Azabudai Hills Garden Plaza B B1F", timeFromHotel: "約 35 分", smoking: "全面禁菸",
      tags: ["kids", "nonsmoking", "azabudai"],
      desc: "以「沒有地圖的美術館」為概念，館內不設固定參觀路線，作品會離開原本房間與其他作品連結互動，形成持續變化的沉浸式光影與花卉世界。",
      route: "步行至池袋站 → 丸之內線至霞ヶ関站（19分）→ 轉日比谷線 1 站至神谷町站（2分）→ 5 號出口步行 2 分。",
      advice: "安排前先看官方售票頁可預約時段。已由台場遷至麻布台之丘，可與同區 YORONIKU TOKYO 排在同一天（不同棟，需步行移動）。",
      url: "https://www.teamlab.art/zh-hant/e/borderless-azabudai/"
    },
    {
      id: "tl-planets", cat: "teamlab", areaLabel: "豐洲", lat: 35.6491, lon: 139.7898,
      name: "teamLab Planets TOKYO（豐洲）", score: "涉水體驗", meta: "新豐洲站步行 1 分",
      address: "東京都江東区豊洲6-1-16", timeFromHotel: "約 45 分", smoking: "全面禁菸",
      tags: ["kids", "nonsmoking"],
      desc: "結合水、花園與數位藝術的身體參與式美術館。赤腳走進水中時，投影錦鯉游動軌跡會隨參觀者即時運算變化；另設有 Athletics Forest 身體互動區。",
      route: "步行至池袋站 → 有樂町線直達豐洲站（約 29 分）→ 轉百合海鷗線 1 站至新豐洲站步行 1 分。",
      advice: "水區需脫鞋襪，部分位置水深達成人膝蓋附近，帶小朋友建議準備替換衣物與好捲起的褲裝。",
      url: "https://www.teamlab.art/zh-hant/e/planets/"
    },
    {
      id: "y01", cat: "yakiniku", areaLabel: "赤坂", lat: 35.6761, lon: 139.7374,
      name: "01｜赤坂らいもん", score: "4.54", award: "2026 Gold · 燒肉百名店",
      timeFromHotel: "35–40 分", smoking: "全面禁菸", tags: ["top", "nonsmoking", "azabudai"],
      address: "東京都港区赤坂3-9-12 メトロビル 4F",
      desc: "本頁評分最高（619 則評論），2026 年獲食べログ最高等級 Gold 獎。以厚切牛舌及優質和牛料理聞名，採完全預約制。",
      route: "步行至池袋站 → 丸之內線直達赤坂見附站（約 22 分，免轉乘）→ 步行 1–2 分。",
      advice: "訂位極難取得，建議先確認能訂到座位再排當天其他行程，不適合當臨時候位選項。"
    },
    {
      id: "y02", cat: "yakiniku", areaLabel: "京成立石", lat: 35.7385, lon: 139.8492,
      name: "02｜焼肉 幸泉", score: "4.37", award: "2026 Silver · 燒肉百名店",
      timeFromHotel: "55–65 分", smoking: "分區（1F禁菸）", tags: ["top"],
      address: "東京都葛飾区立石1-18-5",
      desc: "評分第二高的下町醬汁燒肉名店（684 則評論）。重視各部位切法與特製醃拌醬汁，牛舌、赤身肉與內臟皆具特色。",
      route: "步行至池袋站 → JR 山手線至日暮里（12分）→ 京成本線至青砥（15分）→ 京成押上線 1 站至京成立石步行 1 分（距離最遠 12.5km）。",
      advice: "2 樓可吸菸，帶孩子務必預約 1 樓禁菸座；預約需求極高，需先搶位再安排。"
    },
    {
      id: "y03", cat: "yakiniku", areaLabel: "麻布台之丘", lat: 35.6606, lon: 139.7408,
      name: "03｜YORONIKU TOKYO", score: "4.36", award: "2026 Silver · 全包廂",
      timeFromHotel: "40–45 分", smoking: "全面禁菸", tags: ["top", "nonsmoking", "azabudai"],
      address: "東京都港区麻布台1-3-1 麻布台ヒルズ タワープラザ 3F", phone: "+81-3-5549-4629",
      desc: "延續南青山「よろにく」風格，全包廂空間搭配專人桌邊料理。代表料理有絲絹里肌（シルクロース）、夏多布里昂炸牛排三明治與松露壽喜燒。",
      route: "步行至池袋站 → 丸之內線至霞ヶ関（19分）→ 轉日比谷線 1 站至神谷町站 5 號出口直通。",
      advice: "可與 teamLab Borderless 同日安排（分屬不同棟）。須選套餐且另收 10% 服務費；不接待學齡前兒童與嬰兒車；48h 內取消收 50%。"
    },
    {
      id: "y04", cat: "yakiniku", areaLabel: "本鄉（近池袋）", lat: 35.7082, lon: 139.7604,
      name: "04｜焼肉 ジャンボ はなれ", score: "4.33", award: "2026 Bronze · 野原燒名店",
      timeFromHotel: "25–30 分", smoking: "全面禁菸", tags: ["top", "near", "nonsmoking", "ikebukuro"],
      address: "東京都文京区本郷3-27-9 アンリツビル B1F～1F",
      desc: "連年得獎的老牌名店（1,633 則評論）。招牌「野原燒」以大判薄切和牛搭配蛋液享用，另有夏多布里昂套餐可選。",
      route: "步行至池袋站 → 丸之內線直達本鄉三丁目站（約 11 分，免轉乘）→ 步行 4–5 分，交通超順！",
      advice: "預約時可先確認套餐是否含野原燒，及稀少部位是否需事先預留。"
    },
    {
      id: "y05", cat: "yakiniku", areaLabel: "足立區鹿濱", lat: 35.7745, lon: 139.7485,
      name: "05｜スタミナ苑", score: "4.26", award: "2026 Silver · 傳奇名店",
      timeFromHotel: "45–60 分", smoking: "全面禁菸", tags: ["top", "nonsmoking"],
      address: "東京都足立区鹿浜3-13-4",
      desc: "評論數 2,797 則的足立區傳奇老派燒肉。搜尋務必加上「鹿濱」以免誤認其他同名店。",
      route: "無鐵路直達：JR 至王子站轉計程車 10–15 分；或 3 人直接從飯店搭計程車約 25–30 分最省力。",
      advice: "建議當成獨立行程安排，預留充裕往返時間，出發前先查當日營業公告。"
    },
    {
      id: "y06", cat: "yakiniku", areaLabel: "惠比壽", lat: 35.6475, lon: 139.7124,
      name: "06｜蕃 YORONIKU", score: "4.25", award: "2026 Silver · 桌邊代烤",
      timeFromHotel: "30 分", smoking: "全面禁菸", tags: ["top", "near", "nonsmoking", "shibuya"],
      address: "東京都渋谷区恵比寿1-11-5 GEMS恵比寿 8F",
      desc: "連續多年獲 Silver 獎（2,037 則評論），提供精緻和牛套餐與全程專人桌邊代烤，不熟和牛部位也能輕鬆享受最佳熟度。",
      route: "步行至池袋站 → JR 埼京線或湘南新宿線直達惠比壽站（13分，免轉乘）→ 東口步行 2 分。",
      advice: "適合初次體驗東京精緻燒肉或紀念日聚餐，務必提前訂位並確認套餐與飲食限制。"
    },
    {
      id: "y07", cat: "yakiniku", areaLabel: "澀谷宇田川町", lat: 35.6626, lon: 139.6976,
      name: "07｜炭火焼 ゆうじ", score: "4.19", award: "2026 Bronze · 炭火內臟",
      timeFromHotel: "35 分", smoking: "全面禁菸", tags: ["top", "nonsmoking", "shibuya"],
      address: "東京都渋谷区宇田川町11-1 松沼ビル 1F",
      desc: "本頁收藏人數最多的澀谷名店（2,469 則評論），以炭火內臟（ホルモン）料理見長，鄰近東急手創館。",
      route: "步行至池袋站 → JR 埼京線／湘南新宿線至澀谷站（11分）→ 步行約 10 分。",
      advice: "以內臟料理為主，預約前建議先看官方菜單確認同行者口味是否合適。"
    },
    {
      id: "y08", cat: "yakiniku", areaLabel: "阿佐谷", lat: 35.7042, lon: 139.6338,
      name: "08｜SATOブリアン 本店", score: "4.04", award: "2026 Bronze · 菲力名店",
      timeFromHotel: "40–45 分", smoking: "全面禁菸", tags: ["top", "nonsmoking"],
      address: "東京都杉並区阿佐谷南3-44-2 新井ビル 1F",
      desc: "以菲力、夏多布里昂與招牌炸牛排「ブリカツ」著稱（1,162 則評論），店長おまかせ套餐形式。",
      route: "池袋 → JR 至新宿（5分）→ 轉黃色車身中央・總武線各站停車至阿佐ヶ谷（13分）→ 南口步行 2 分。（假日快速不停站！）",
      advice: "本店限 2–6 人預約；阿佐谷有多家分店（如にごう店），導航與預約務必核對實際店名。"
    },
    {
      id: "y09", cat: "yakiniku", areaLabel: "南青山", lat: 35.6612, lon: 139.7118,
      name: "09｜よろにく", score: "3.80", award: "2026 Bronze · 3,101 評論",
      timeFromHotel: "40 分", smoking: "全面禁菸", tags: ["nonsmoking"],
      address: "東京都港区南青山6-6-22 ルナロッサ南青山 B1F",
      desc: "本頁評論數最多（3,101 則），口碑極穩定的南青山名店（與惠比壽蕃 YORONIKU 為不同店舖）。",
      route: "池袋 → 副都心線急行至明治神宮前（9分）→ 轉千代田線 1 站至表參道站 B1 出口步行 10 分。",
      advice: "適合結合表參道／青山購物行程，預約時留意套餐外另有服務費。"
    },
    {
      id: "y10", cat: "yakiniku", areaLabel: "西麻布", lat: 35.6619, lon: 139.7235,
      name: "10｜焼肉うしごろ 西麻布本店", score: "3.63", award: "燒肉百名店 2026",
      timeFromHotel: "40 分", smoking: "全面禁菸", tags: ["nonsmoking"],
      address: "東京都港区西麻布2-24-14 Barbizon73 1F",
      desc: "主打牛舌與燒涮牛肉（1,405 則評論），在銀座、新宿、池袋等地皆有分店，彈性最高。注意區分一般うしごろ與高階全包廂 USHIGORO S.。",
      route: "池袋 → 副都心線至明治神宮前（9分）→ 轉千代田線 2 站至乃木坂站 5 號出口步行 6 分。",
      advice: "可依當天動線改挑銀座或池袋分店，先確認分店再比對套餐與時段。"
    },
    {
      id: "y11", cat: "yakiniku", areaLabel: "大塚（池袋一站）", lat: 35.7322, lon: 139.7276,
      name: "11｜東京苑 大塚本店", score: "3.52", award: "離 MIMARU 最近",
      timeFromHotel: "15–20 分", smoking: "全面禁菸", tags: ["near", "nonsmoking", "ikebukuro"],
      address: "東京都豊島区北大塚2-7-9 第33東京ビルディング B1F",
      desc: "離住宿僅 1.6 公里！以招牌「元祖 10 秒ロース」與厚切里肌聞名，提供線上預約，適合抵日當晚或行程較滿時前往。",
      route: "池袋站搭 JR 山手線 1 站至大塚站（2–3分）→ 北口步行 2 分；或從飯店搭計程車約 10 分。",
      advice: "厚切橫膈膜等稀少部位可訂位時先問能否預留；肝臟料理須燒烤食用，不可生食。"
    },
    {
      id: "y12", cat: "yakiniku", areaLabel: "澀谷", lat: 35.6606, lon: 139.7016,
      name: "12｜牛若丸 澀谷店", score: "3.30", award: "和牛吃到飽（可吸菸）",
      timeFromHotel: "25–30 分", smoking: "全店可吸菸", tags: ["near", "shibuya"],
      address: "東京都渋谷区渋谷1-25-6 パークサイド共同ビル 6F", phone: "+81-3-6635-1098",
      desc: "和牛批發商直營吃到飽，每日 12:00–23:30 連續營業。90 分鐘 ¥1,980 起、和牛 110 種 2 小時吃喝到飽 ¥5,000。",
      route: "池袋 → JR 埼京線至澀谷站（11分）→ 步行 2 分。",
      advice: "⚠️ 全店可吸菸，依日本法規未滿 20 歲不可入店；帶孩子請改選同區 16 ウシロー。"
    },
    {
      id: "y13", cat: "yakiniku", areaLabel: "新宿西口", lat: 35.6912, lon: 139.6986,
      name: "13｜やきにく亭 六歌仙 西口本店", score: "3.25", award: "燒肉＋涮涮鍋＋壽喜燒",
      timeFromHotel: "25 分", smoking: "全面禁菸（有吸菸室）", tags: ["near", "nonsmoking", "kids", "shinjuku"],
      address: "東京都新宿区西新宿1-10-2 110ビル 10F", phone: "+81-3-3348-8676",
      desc: "1986 年創立的新宿人氣吃到飽，可同時品嚐和牛燒肉、涮涮鍋與壽喜燒，空間沉穩寬敞，適合家庭與朋友聚餐。",
      route: "池袋 → JR 埼京線或山手線至新宿站（5–9分）→ 南口步行 3 分（京王百貨前 10F）。",
      advice: "選套餐前確認牛肉等級、海鮮與飲料暢飲；注意六歌仙在新宿西口有 3 家分店，導航請核對本店地址。"
    },
    {
      id: "y14", cat: "yakiniku", areaLabel: "上野", lat: 35.7131, lon: 139.7768,
      name: "14｜上野 和牛燒肉 USHIHACHI 極", score: "3.23", award: "親子首選 · 夜景和牛",
      timeFromHotel: "30 分", smoking: "全面禁菸", tags: ["kids", "near", "nonsmoking"],
      address: "東京都台東区上野7-2-4 FUNDES上野 10F", phone: "+81-3-5830-8829",
      desc: "JR 上野站旁 10 樓夜景黑毛和牛燒肉，整頭採購 CP 值高，招牌「トロ肉 3 秒炙燒」。營業：午 11:30–15:00 / 晚 16:00–23:00。",
      route: "池袋 → JR 山手線直達上野站（17分，免轉乘）→ 淺草口步行 1 分。",
      advice: "帶孩子最安心！全面禁菸、歡迎兒童與嬰兒車；「和牛套餐（¥10,000 / 含暢飲 ¥12,000）」不含生肉與內臟。當天取消收 100%。"
    },
    {
      id: "y15", cat: "yakiniku", areaLabel: "淺草", lat: 35.7145, lon: 139.7936,
      name: "15｜焼肉 125（イチニゴ）", score: "3.23", award: "12/27–1/5 營業至凌晨4點",
      timeFromHotel: "45 分", smoking: "分區（1F禁菸）", tags: ["kids"],
      address: "東京都台東区浅草2-11-13",
      desc: "淺草木質調平價黑毛和牛與內臟燒肉，招牌厚切「傳說雷門盛」。12/27–1/5 每日 12:00–翌日 04:00 營業，逛淺草宵夜超方便。",
      route: "池袋 → JR 山手線至秋葉原（22分）→ 轉筑波快線至淺草站 A1 出口唐吉訶德旁巷子即達。",
      advice: "套餐 ¥3,000–¥4,980（+¥1,500 可 2hr 暢飲），支援信用卡/Suica/PayPay。帶孩子務必指定 1 樓禁菸座。"
    },
    {
      id: "y16", cat: "yakiniku", areaLabel: "澀谷", lat: 35.6602, lon: 139.6982,
      name: "16｜ウシロー 澀谷店", score: "3.14", award: "10+種牛舌吃到飽",
      timeFromHotel: "25–30 分", smoking: "分區（歡迎兒童）", tags: ["kids", "near", "shibuya"],
      address: "東京都渋谷区宇田川町30-5 8F", phone: "+81-3-6835-1334",
      desc: "2026 年 2 月開幕，主打多達 10 種以上牛舌（含厚切牛舌）與國產和牛吃到飽。營業：平日 16:00–23:30 / 假日 12:00–23:30。",
      route: "池袋 → JR 埼京線／湘南新宿線至澀谷站（11分）→ 八公口步行 2 分（宇田川派出所對面全家 8F）。",
      advice: "90 分鐘吃到飽 ¥4,000 / ¥5,000 / ¥6,500（專攻厚切牛舌選 ¥6,500）。歡迎兒童，預約請註明需禁菸區。"
    },
    {
      id: "s01", cat: "sushi", areaLabel: "新宿東口", lat: 35.6948, lon: 139.7014,
      name: "01｜鮨やまけん 新宿東口店", score: "3.49", award: "壽司＋割烹套餐",
      timeFromHotel: "25–30 分", smoking: "全面禁菸", tags: ["near", "nonsmoking", "kids", "shinjuku"],
      address: "東京都新宿区歌舞伎町1-18-9 WaMall歌舞伎町 6F", phone: "+81-3-6380-3977",
      desc: "三間壽司中評分最高（1,024 則評論）且離住宿最近！以「持續進化的壽司」提供職人握壽司與割烹套餐，並可追加海膽本鮪魚手卷。",
      route: "池袋 → JR 埼京線或山手線至新宿站（5–9分）→ 東口 B13 出口步行 4 分（西武新宿站步行 2 分）。",
      advice: "曾有鮪魚握壽司吃到飽但非全菜單吃到飽，訂位前先看當期套餐方案，有過敏或生食限制可提前告知。"
    },
    {
      id: "s02", cat: "sushi", areaLabel: "惠比壽", lat: 35.6472, lon: 139.7082,
      name: "02｜日本橋 すし処 二ノ宮 惠比壽店", score: "3.32", award: "高級同源 · 平價套餐",
      timeFromHotel: "30 分", smoking: "全面禁菸", tags: ["near", "nonsmoking", "kids", "shibuya"],
      address: "東京都渋谷区恵比寿西1-9-5 東急ステイ渋谷恵比寿 B1F", phone: "+81-3-6809-0425",
      desc: "2026 年 5 月開幕，使用高級壽司店同源魚料與熟成赤醋飯，由名店監修。非板前而是桌席與 2/6 人包廂，每日 12:00–23:30 營業。",
      route: "池袋 → JR 埼京線或湘南新宿線直達惠比壽站（13分，免轉乘）→ 步行 1 分。",
      advice: "おまかせ 15 貫 ¥3,850、極上 15 貫（含海膽/大腹）¥6,490。歡迎兒童、有繁中菜單。⚠️ 僅收無現金（信用卡不含 AMEX / PayPay），勿擦濃烈香水。"
    },
    {
      id: "s03", cat: "sushi", areaLabel: "澀谷", lat: 35.6604, lon: 139.6984,
      name: "03｜海王 澀谷店", score: "3.15", award: "壽司＋天婦羅 · 中文服務",
      timeFromHotel: "25–30 分", smoking: "分區吸菸", tags: ["near", "shibuya"],
      address: "東京都渋谷区宇田川町31-9 6F",
      desc: "2025 年 7 月開幕的壽司酒場，以居酒屋平價同時享用握壽司與酥脆天婦羅，設有包廂並提供繁中菜單與中文服務人員。",
      route: "池袋 → JR 埼京線或湘南新宿線至澀谷站（11分）→ 八公口步行 2 分（比副都心線近）。",
      advice: "套餐含暢飲 ¥3,500–¥4,500，歡迎兒童與嬰兒車；12 月採 2 小時用餐制，怕煙味訂位時請先告知安排。"
    },
    {
      id: "shop-victoria", cat: "shopping", areaLabel: "神田雪具街", lat: 35.6961, lon: 139.7647,
      name: "Victoria 御茶之水本店", score: "必逛旗艦", award: "7F青少年雪衣褲 · 5F成人Ski · 退稅",
      timeFromHotel: "約 22 分", smoking: "全面禁菸", tags: ["kids", "nonsmoking"],
      address: "Victoria Ochanomizu Main Store",
      img: "img/auto/kanda-ski-gear.jpg",
      desc: "神田雪具街最大旗艦館，7F 整層 Junior 青少年專區、5F 成人 Ski 區，13 歲可同時試穿比對並現場退稅；12/31 除夕約 11:00–17:00/18:00，建議 11:00 開門先到。",
      route: "步行至池袋站 → 丸之內線至御茶之水站（約 16 分）→ 步行約 5 分（神田小川町）。",
      advice: "7F 青少年雪衣褲、5F 成人 Ski、可現場辦理退稅。12/31 除夕建議 11:00 開門先到。"
    },
    {
      id: "shop-murasaki", cat: "shopping", areaLabel: "神田雪具街", lat: 35.6955, lon: 139.7659,
      name: "Murasaki Sports 神田小川町店", score: "潮流配件", award: "青少年潮流雪衣 · 防摔護具 · 配件",
      timeFromHotel: "約 23 分", smoking: "全面禁菸", tags: ["kids", "nonsmoking"],
      address: "Murasaki Sports Kanda Ogawamachi",
      img: "img/auto/kanda-ski-gear.jpg",
      desc: "Burton / ROXY / QUIKSILVER 青少年款式與防摔褲、護膝、毛帽最齊全；12/31 公告 10:00–18:00 營業，可作 Victoria 第二備案。",
      route: "步行至池袋站 → 丸之內線至淡路町／御茶之水站 → 步行約 5 分。",
      advice: "12/31 營業 10:00–18:00，適合作為 Victoria 第二備案與補齊防摔護具、毛帽。"
    },
    {
      id: "shop-vail", cat: "shopping", areaLabel: "神田雪具街", lat: 35.6952, lon: 139.7671,
      name: "Vail Ski Shop（スキーショップ ベイル）", score: "Ski 專賣", award: "雙板Ski專賣 · 雪鏡安全帽 · 專業選品",
      timeFromHotel: "約 24 分", smoking: "全面禁菸", tags: ["kids", "nonsmoking"],
      address: "Ski Shop Vail Kanda",
      img: "img/auto/kanda-ski-gear.jpg",
      desc: "淡路町站 B7 出口靖國通雙板 Ski 專賣店，Smith / Oakley / uvex 青少年與成人雪鏡安全帽齊全；12/31 建議 16:30 前造訪。",
      route: "池袋 → 丸之內線至淡路町站（約 17 分）→ B7 出口靖國通步行 2 分。",
      advice: "雙板 Ski 與雪鏡安全帽專業選品齊全，12/31 建議 16:30 前造訪。"
    },
    {
      id: "shop-fuso", cat: "shopping", areaLabel: "神田雪具街", lat: 35.6968, lon: 139.7642,
      name: "FUSO SKI & BOOTS TUNE", score: "50年老店", award: "老字號Ski專賣 · 2F雪衣安全帽 · 調校",
      timeFromHotel: "約 22 分", smoking: "全面禁菸", tags: ["kids", "nonsmoking"],
      address: "FUSO SKI & BOOTS TUNE Ochanomizu",
      img: "img/auto/kanda-ski-gear.jpg",
      desc: "御茶之水 50 年老字號雙板專賣店，1F 雪靴雪板、2F Ski 雪衣褲與安全帽護具，對青少年尺碼調校經驗豐富。",
      route: "池袋 → 丸之內線至御茶之水站（約 16 分）→ 步行約 5 分。",
      advice: "1F 雪靴雪板、2F 雪衣褲與安全帽護具，適合需要青少年尺碼與雪靴調校。"
    }
  ]
};
