/**
 * 2027 Kyushu 9-Day Tour — itinerary rendering and page interactions
 */

// --- 1. Dynamic Itinerary Data ---
const activeItineraryData = {
    1: {
        mode: "public", title: "抵達福岡・博多晚餐", route: "福岡機場 ➤ 博多／天神 ➤ 飯店",
        mileage: "免費接駁巴士＋地下鐵", time: "地下鐵福岡空港站至博多約 5～10 分鐘", toll: "免費接駁巴士＋地下鐵單程票價",
        image: "images/day1-fukuoka-arrival.png", imageAlt: "冬夜抵達福岡博多站",
        tip: "抵達日不排遠程景點；完成入境、領行李與入住後，在博多站周邊簡單用餐。兩組依各自航班時間會合。",
        meals: { breakfast: "出發前／機上", lunch: "機上或機場", dinner: "博多站周邊拉麵或宵夜" },
        accommodation: "福岡（兩組分住）<br><strong>JR九州飯店 Blossom博多中央（Booking.com）</strong>・<a href='https://maps.app.goo.gl/yg8WoT5nu21Ryogm8' target='_blank' rel='noopener'>Google Maps 導航 📍</a><br><strong>福岡皇家花園飯店（Agoda）</strong>・<a href='https://maps.app.goo.gl/7ZktNC5JUVCmjCpJ6' target='_blank' rel='noopener'>Google Maps 導航 📍</a>", parkingSpots: [],
        timeline: [
            { time: "抵達後", title: "福岡機場入境", desc: "完成入境與領取行李後，搭免費接駁巴士轉乘地下鐵前往博多。" },
            {
                time: "入境後", title: "免費接駁巴士 ➤ 地下鐵 ➤ 博多", type: "transport",
                desc: "從國際線航廈依指標搭免費接駁巴士，在「國內線航廈／地下鐵福岡空港站」下車，再搭地下鐵空港線前往博多站。",
                payments: [
                    "實體感應卡：進出站使用同一張卡",
                    "Apple Pay：進出站使用同一裝置",
                    "Google Wallet：進出站使用同一裝置",
                    "現金：在售票機購買單程票"
                ],
                note: "信用卡、手機與發卡銀行仍可能有限制；若感應失敗，直接改用現金購票。"
            },
            { time: "晚上", title: "飯店 Check-in", desc: "先安頓行李，不另外安排遠距離移動。" },
            { time: "晚餐", title: "博多站周邊用餐", desc: "依抵達時間安排拉麵、居酒屋或便利商店補給。" }
        ]
    },
    2: {
        mode: "public", title: "福岡 ➤ 熊本・熊本城", route: "博多 ➤ 熊本 ➤ 熊本城 ➤ 城彩苑",
        mileage: "九州新幹線＋市電／步行", time: "博多 10:20 ➤ 熊本 10:52（瑞穗 605 號）", toll: "新幹線、市電與景點門票",
        image: "images/day5.png", imageAlt: "熊本城與城彩苑",
        tip: "抵達熊本後先寄放行李，再集中走熊本城與城彩苑，避免跨區折返。",
        meals: { breakfast: "福岡飯店／博多站", lunch: "城彩苑或熊本城周邊", dinner: "勝烈亭黑豬排或馬肉料理" },
        accommodation: "熊本市中央區（第一晚，連住兩晚）<br><strong>Candeo Hotels Kumamoto Shinshigai（Agoda）</strong>・<a href='https://www.google.com/maps/search/?api=1&query=Candeo+Hotels+Kumamoto+Shinshigai' target='_blank' rel='noopener'>Google Maps 導航 📍</a>", parkingSpots: [],
        timeline: [
            {
                time: "10:20～10:52", title: "九州新幹線 瑞穗（みずほ）605 號：博多 ➤ 熊本 ✅ 已訂位", type: "transport",
                desc: "10:20 從博多站出發，10:52 抵達熊本站，車程 32 分鐘。全團 7 人都在 <strong>5 號車</strong>；抵達後先到飯店寄放行李。",
                detailTitle: "已訂車票與取票方式", detailIcon: "ri-ticket-2-line",
                payments: [
                    "座位：<strong>5 號車 16 排 A・B・C，17 排 A・B・C・D</strong>（禁煙・指定席，共 7 席）",
                    "取票：<strong>只有付款信用卡的持卡人本人可以取票</strong>，需帶該張信用卡、預約編號與訂票時填的電話號碼末 4 碼，到博多站「指定席券売機」或綠色窗口取票；預約編號請向訂票人確認",
                    "建議 Day 1 晚上先在博多站取好票，或當天 09:45 前到站取票、找月台",
                    "<strong>全團行李規定：每人行李三邊合計（長＋寬＋高，含輪子與把手）須在 160 cm 以下</strong>，例如 30×50×80 cm，才能放上行李架；我們的座位不能放特大行李，超過尺寸帶上車要付 ¥1,000 手續費。單件 30 kg 以內。<a href='https://www.jrkyushu.co.jp/chinese/guide/oversized_baggage.html' target='_blank' rel='noopener'>JR 九州攜帶大件行李說明 🔗</a>"
                ],
                note: "進出新幹線閘門請使用取出的實體車票；交通 IC 卡、感應信用卡、Apple Pay 或 Google Wallet 不能代替這張車票。"
            },
            {
                time: "10:52 抵達後", title: "啟用熊本市電 24 小時乘車券", type: "transport",
                desc: "在熊本站準備搭乘市電前，以手機購買並啟用；從啟用時間起連續 24 小時內可無限搭乘熊本市電全線，可跨 Day 2、Day 3 使用。",
                detailTitle: "票券資訊與購買方式",
                payments: [
                    "票價：成人（國中生以上）¥600；兒童（小學生）¥300",
                    "QUICK TRIP：直接使用手機瀏覽器購買，不必安裝 App",
                    "乗換案内（Jorudan）：先安裝 App，再於 App 內購買",
                    "My Route：先安裝 App，再於 App 內購買",
                    "官方說明：<a href='https://www.kotsu-kumamoto.jp/kihon/pub/detail.aspx?c_id=66&id=1434&pg=1' target='_blank' rel='noopener'>熊本市交通局｜市電 24 小時乘車券 🔗</a>"
                ],
                note: "下車時向司機出示手機上的有效票券畫面，不要觸碰 IC 讀卡機。手機沒電或無法顯示票面時，需另付車資；有效時間內另附熊本城、水前寺成趣園等設施優惠。"
            },
            { time: "中午", title: "熊本城", funpass: "深度體驗：熊本城＋湧湧座", desc: "安排城內參觀並視當日開放範圍調整停留時間。" },
            { time: "下午", title: "櫻之馬場 城彩苑", desc: "逛熊本特色商店與小吃，之後回飯店休息。" },
            { time: "晚上", title: "熊本特色晚餐", desc: "勝烈亭黑豬排或馬肉料理，熱門店建議預約。" }
        ]
    },
    3: {
        mode: "public", title: "熊本深度一日遊", route: "熊本市區 ➤ 熊本熊廣場 ➤ 水前寺成趣園 ➤ 上下通",
        mileage: "熊本市電＋步行", time: "市區一日", toll: "市電車資與景點門票",
        image: "images/day3-kumamoto.png", imageAlt: "熊本市區與水前寺成趣園",
        tip: "熊本熊廣場表演需依官方公布時段安排；若沒有演出，仍可參觀展示並順遊市區。",
        meals: { breakfast: "熊本飯店", lunch: "水前寺／市區餐廳", dinner: "上下通商店街周邊" },
        accommodation: "熊本市中央區（第二晚）<br><strong>Candeo Hotels Kumamoto Shinshigai（Agoda）</strong>・<a href='https://www.google.com/maps/search/?api=1&query=Candeo+Hotels+Kumamoto+Shinshigai' target='_blank' rel='noopener'>Google Maps 導航 📍</a>", parkingSpots: [],
        timeline: [
            { time: "上午", title: "熊本熊廣場", desc: "先確認熊本熊當日活動時刻，預留排隊時間。" },
            { time: "中午", title: "水前寺成趣園", desc: "搭市電前往，安排庭園散步與午餐。" },
            { time: "下午", title: "上通・下通商店街", desc: "購物、咖啡與自由活動。" },
            { time: "晚上", title: "熊本第二晚", desc: "回市中心用餐，並為隔日包車行程整理行李。<strong>回飯店前先在便利商店買好隔天早餐</strong>，隔天 06:15 就要集合，來不及吃飯店早餐。" }
        ]
    },
    4: {
        mode: "charter", title: "高千穗峽划船・阿蘇草千里 ➤ 由布院", route: "熊本飯店 ➤ 高千穗峽 ➤ 阿蘇火山／草千里 ➤ 由布院",
        mileage: "海獅（Hiace）包車 8 小時（06:30～14:30）", time: "純移動約 5 小時 15 分；全程 8 小時", toll: "包車費（超時每 1 小時 ¥5,000）、高速／停車費與划船費依報價",
        image: "images/day4.png", imageAlt: "阿蘇草千里與火山景觀",
        tip: "高千穗峽划船需在 <strong>2027/1/16（六）09:00 日本時間（台灣 08:00）</strong>準時上網搶訂：<a href='https://eipro.jp/takachiho1/eventCalendars/index' target='_blank' rel='noopener'>高千穗峽划船預約網站 🔗</a>。包車方案為 8 小時，06:30～14:30 剛好排滿；每站請準時上車，<strong>超時每 1 小時加收 ¥5,000，累計計算</strong>。車輛已配雪胎，但清晨山路天色未亮且可能結冰，仍需預留時間。大觀峰不在方案內，順路停留約需多 40～50 分鐘，想加要預算約 ¥5,000 超時費；若積雪、結冰或道路管制，優先縮短草千里停留。",
        meals: { breakfast: "前一晚（1/29）先在便利商店買好，車上吃（飯店早餐 06:30 才開始）", lunch: "阿蘇赤牛料理", dinner: "由布院旅館或湯之坪街道周邊" },
        accommodation: "由布院（一晚；約 14:30 抵達）<br><strong>湯布院燈之宿 Yufuin Lamp no Yado（Agoda）</strong>・<a href='https://www.google.com/maps/search/?api=1&query=Yufuin+Lamp+no+Yado' target='_blank' rel='noopener'>Google Maps 導航 📍</a>", parkingSpots: [],
        timeline: [
            {
                time: "06:15", title: "飯店大廳集合 ➤ 走到上車點", type: "transport",
                desc: "帶著行李與前一晚買好的早餐在 12 樓大廳集合，步行約 2 分鐘到上車點，06:30 準時上車。",
                detailTitle: "包車上車地點（待司機確認）", detailIcon: "ri-map-pin-user-line",
                payments: [
                    "<strong>早餐請前一晚（1/29）先在便利商店買好</strong>：飯店早餐 06:30 才開始，來不及吃",
                    "<strong>上車點：「新市街」巴士站旁的大馬路</strong>，離飯店約 150 m（<a href='https://www.google.com/maps/search/?api=1&query=32.79797,130.7056' target='_blank' rel='noopener'>上車點地圖 📍</a>）；請司機停在站牌附近，不要停在站牌正前方",
                    "<strong>飯店門口不能上下車</strong>：緊鄰商店街且為單行道，官網請客人不要在門口停車",
                    "雨天備案：<a href='https://www.google.com/maps/search/?api=1&query=パスート24+辛島公園+熊本市中央区辛島町2-1' target='_blank' rel='noopener'>パスート24 辛島公園停車場 📍</a>，步行約 5 分鐘，24 小時營業，各樓層電梯前可上下車；限高 2.3 m、寬 2.05 m、長 5 m（加長版海獅不能進），60 分鐘 ¥200",
                    "飯店：〒860-0803 熊本市中央区新市街 8-7 TERRACE87，電話 096-327-8480（<a href='https://www.candeohotels.com/ja/kumamoto-shinshigai/access/' target='_blank' rel='noopener'>官網交通說明 🔗</a>）"
                ],
                note: "上車點依地圖資料挑選，不是官方指定的上下車處，實際停車位置以包車司機確認為準。"
            },
            { time: "06:30～08:30", title: "熊本 ➤ 高千穗峽第 1 御塩井停車場", desc: "約 75 km，預估車程約 2 小時；冬季清晨山路天色暗且可能結冰，請包車司機預留緩衝。早餐在車上吃。" },
            {
                time: "08:30～09:00", title: "抵達高千穗峽・划船報到", type: "transport",
                desc: "停車後先到受理處報到，時間充裕可在峽谷步道拍照；這 30 分鐘也是清晨山路的緩衝。",
                detailTitle: "停車地點與車輛限制", detailIcon: "ri-parking-box-line",
                payments: [
                    "<strong>目的地：第 1 御塩井（おしおい）停車場</strong>，划船受理處就在停車場內（<a href='https://www.google.com/maps/search/?api=1&query=32.7016613,131.3003766' target='_blank' rel='noopener'>停車場地圖 📍</a>）；停車費 ¥1,000，不能預約",
                    "導航電話：高千穂峡淡水魚水族館 0982-72-2269（就在停車場旁）；划船受理處 0982-82-2140",
                    "<strong>車輛限制：寬超過 2 m 或長超過 5 m 的車，不能停收費停車場</strong>。我們的車型是海獅（Hiace）：標準版長約 4.7 m 可以停；加長版或 Grand Cabin 約 5.4 m 不能停，請先跟業者確認是哪一款",
                    "大型車的團體要在第 3 大橋停車場下車，步行到划船處約 20 分鐘（約 1 km）",
                    "停車場客滿時的備案：<a href='https://www.google.com/maps/search/?api=1&query=32.7054456,131.2974317' target='_blank' rel='noopener'>第 2 あららぎ停車場 📍</a>，¥1,000，步行約 15 分鐘（約 700 m）",
                    "官方說明：<a href='https://takachiho-kanko.info/boat/detail.php' target='_blank' rel='noopener'>高千穗町觀光協會｜划船與停車場 🔗</a>"
                ],
                note: "1/30 是週六，停車場可能很早就客滿；若停到較遠的停車場，請直接先往受理處移動，遲到不退款。"
            },
            {
                time: "09:00～09:45", title: "高千穗峽划船 🚣", type: "transport",
                desc: "在<a href='https://www.google.com/maps/search/?api=1&query=高千穂峡+貸しボート' target='_blank' rel='noopener'>高千穗峽 📍</a>柱狀節理峭壁間划船 30 分鐘，近距離仰望真名井瀑布。受理處在第 1 御塩井停車場內，請提早 15 分鐘報到。",
                detailTitle: "划船預約資訊（需搶票）", detailIcon: "ri-calendar-check-line",
                payments: [
                    "搶票時間：<strong>2027/1/16（六）09:00 日本時間＝台灣 08:00</strong> 開放（乘船日 2 週前），至 1/28 09:00 截止",
                    "預約網址：<a href='https://eipro.jp/takachiho1/eventCalendars/index' target='_blank' rel='noopener'>高千穗峽貸しボート預約網站 🔗</a>（僅限網路預約、信用卡預付，不接受電話預約，也沒有候補）；請切換到「週」或「日」檢視，砂時計＝尚未開放、×＝已截止或售完",
                    "營業時間 08:30～17:00（最後受理 16:30）；每艘 30 分鐘，超時每 10 分鐘 ¥1,000",
                    "每艘限 3 名（含學齡前兒童時最多 4 名），需依人數預訂多艘；<strong>訂 2 艘以上時，每艘要填不同的代表人姓名</strong>，同一人名下無法重複預約；1/30 官方行事曆價格 ¥5,100／艘",
                    "官方說明：<a href='https://takachiho-kanko.info/boat/' target='_blank' rel='noopener'>高千穗町觀光協會｜貸しボート 🔗</a>"
                ],
                note: "請搶 09:00 開始的時段，3 艘要訂同一時段；若只搶到 09:30，後面會晚 30 分鐘，包車會超過 8 小時、產生超時費（每 1 小時 ¥5,000）。預約後未搭乘或遲到不退款，也不能更改時段；河川暴漲或震度 3 以上地震會停航。當日券於當天早上現場販售、售完為止且不能指定時間。1 月為定期安全檢查月，出發前請再確認 1/30 有營業。"
            },
            { time: "09:45～11:00", title: "高千穗峽 ➤ 阿蘇・草千里", desc: "約 55 km，預估車程約 1 小時 15 分。" },
            { time: "11:00～11:45", title: "阿蘇火山・草千里", desc: "草千里散步、遠眺中岳噴煙；是否能前往中岳火口，視當日火山管制、天候與時間決定。" },
            { time: "11:45～12:30", title: "阿蘇午餐", desc: "在草千里周邊用餐，可找赤牛料理；只有 45 分鐘，建議先選好餐廳或預約。" },
            { time: "12:30～14:30", title: "阿蘇 ➤ 由布院飯店", desc: "約 80 km，預估車程約 1 小時 30 分～2 小時；冬季依路況預留緩衝，14:30 前結束 8 小時包車。" },
            { time: "14:30～18:00", title: "由布院入住・湯之坪街道散步", desc: "先寄放行李或 Check-in，再步行逛湯之坪街道；店家多在 17:00～17:30 打烊，約有 2.5 小時可以慢慢逛。金鱗湖留到隔天早上。" }
        ]
    },
    5: {
        mode: "charter", title: "金鱗湖・別府地獄巡遊 ➤ 福岡", route: "由布院飯店 ➤ 金鱗湖 ➤ 血之池地獄／龍卷地獄 ➤ 鐵輪 ➤ 湯煙展望台 ➤ 海地獄 ➤ 福岡飯店",
        mileage: "海獅（Hiace）包車 10 小時（09:00～19:00）", time: "純移動約 3 小時 30 分；全程 10 小時", toll: "包車費已含過路費、停車費、油費、司機住宿補貼與乘客險（超時每 1 小時 ¥5,000）；三個地獄門票成人每人 ¥1,500 另付",
        image: "images/day5-beppu-hells.png", imageAlt: "血之池地獄與別府湯煙景觀",
        tip: "血之池地獄、龍卷地獄與海地獄皆以 17:00 前入場完成為原則。午餐安排鐵輪地獄蒸，湯煙展望台作短暫停靠；建議 15:00 前離開別府，為前往福岡的高速路段預留冬季與週末車流緩衝。包車 10 小時到 19:00 為止，<strong>超時每 1 小時加收 ¥5,000，累計計算</strong>；車輛已配雪胎。",
        meals: { breakfast: "由布院飯店", lunch: "鐵輪地獄蒸料理", dinner: "福岡市區" },
        accommodation: "福岡博多（第一晚，連住四晚）<br><strong>HOTEL FORZA HAKATAEKI CHIKUSHI-GUCHI（Agoda）</strong>・<a href='https://maps.app.goo.gl/MjMntMRrrZUNfpyEA' target='_blank' rel='noopener'>Google Maps 導航 📍</a>", parkingSpots: [],
        timeline: [
            { time: "07:00～08:00", title: "散步到金鱗湖", desc: "從旅館步行到<a href='https://www.google.com/maps/search/?api=1&query=金鱗湖' target='_blank' rel='noopener'>金鱗湖 📍</a>，單程約 10 分鐘；冬天早晨天冷時有機會看到湖面晨霧。清晨氣溫低、路面可能結冰，請穿保暖並小心腳步。" },
            { time: "08:00～09:00", title: "回旅館吃早餐・退房", desc: "行李請前一晚先整理好，吃完早餐退房，<strong>09:00 帶行李上車</strong>。早餐時間待旅館確認。" },
            { time: "09:00～10:00", title: "由布院旅館 ➤ 血之池地獄", desc: "預估車程約 45～60 分鐘，冬季依道路狀況增加緩衝。" },
            { time: "10:00～11:15", title: "血之池地獄／龍卷地獄", desc: "兩處相鄰，合計停留約 75 分鐘。現場買單點票，每個地獄成人 ¥500、國中小學生 ¥250。龍卷地獄約每 30～40 分鐘噴發一次，抵達後先看下次噴發時間，再決定先逛哪一邊。" },
            { time: "11:15～11:35", title: "前往鐵輪", desc: "移動至鐵輪溫泉區，預留停車與步行時間。" },
            { time: "11:35～13:00", title: "鐵輪地獄蒸午餐", desc: "以溫泉蒸氣料理肉類、海鮮與蔬菜；週末可能候位，應提早抵達。" },
            { time: "13:00～13:30", title: "湯煙展望台", desc: "短暫俯瞰鐵輪溫泉區與湯煙景觀。" },
            { time: "13:45～14:45", title: "海地獄", desc: "參觀代表性的鈷藍色地獄、足湯與商店，控制在一小時內。單點票成人 ¥500、國中小學生 ¥250。" },
            { time: "15:00～17:30", title: "別府 ➤ 福岡飯店", desc: "搭乘包車經高速公路前往福岡，預估約 2～2.5 小時；週末與冬季路況需保留緩衝，預計比 19:00 的包車結束時間早約 1.5 小時。" }
        ]
    },
    6: {
        mode: "public", title: "福岡城跡・大濠公園・teamLab・福岡塔夕陽", route: "博多 ➤ 赤坂 ➤ 舞鶴公園（福岡城跡）➤ 大濠公園 ➤ 唐人町 ➤ BOSS E・ZO ➤ 福岡塔 ➤ MARK IS 福岡ももち ➤ 唐人町站 ➤ 博多",
        mileage: "地下鐵＋步行", time: "由東往西順走到福岡塔，晚餐往回走到 MARK IS、唐人町站", toll: "地下鐵車資、teamLab 與福岡塔門票（九州 FunPASS 可用）",
        image: "images/day1-fukuoka-arrival.png", imageAlt: "福岡市區街景",
        tip: "2/1 是週一：舞鶴公園與大濠公園全天開放，但大濠公園日本庭園、福岡市美術館等設施週一多半休館，本日不排入。BOSS E・ZO FUKUOKA 官方標示全年無休，但個別設施偶有暫停，出發前請查<a href='https://e-zofukuoka.com/news/info/' target='_blank' rel='noopener'>官網公告 🔗</a>。teamLab（精選）與福岡塔（必遊）可用九州 FunPASS。",
        meals: { breakfast: "福岡飯店", lunch: "唐人町商店街周邊", dinner: "MARK IS 福岡ももち 3F 美食廣場" },
        accommodation: "福岡博多（第二晚）<br><strong>HOTEL FORZA HAKATAEKI CHIKUSHI-GUCHI（Agoda）</strong>・<a href='https://maps.app.goo.gl/MjMntMRrrZUNfpyEA' target='_blank' rel='noopener'>Google Maps 導航 📍</a>", parkingSpots: [],
        timeline: [
            { time: "09:30～10:00", title: "博多站 ➤ 地下鐵赤坂站", desc: "飯店步行至博多站，搭地下鐵空港線往姪浜方向約 7 分鐘，在赤坂站下車步行至舞鶴公園。" },
            { time: "10:00～11:15", title: "舞鶴公園・福岡城跡", desc: "免費參觀。爬上<strong>天守台</strong>展望台眺望市區與福岡塔，再看國家重要文化財「南丸多聞櫓」；有興趣可加鴻臚館跡展示館。城跡以石垣為主，沒有天守閣建築。" },
            { time: "11:15～12:15", title: "大濠公園", desc: "從東側進入沿湖散步，冬季可看水鳥與湖景；湖畔星巴克可稍作休息。往北側出口方向走。" },
            { time: "12:15～13:30", title: "唐人町商店街午餐", desc: "由大濠公園北側步行約 10 分鐘，商店街與周邊有定食、拉麵與咖啡店。" },
            { time: "13:30～14:00", title: "唐人町 ➤ BOSS E・ZO FUKUOKA", desc: "步行約 15～20 分鐘（位於みずほ PayPay 巨蛋旁）；不想走可搭計程車約 5 分鐘。" },
            { time: "14:00～16:30", title: "BOSS E・ZO FUKUOKA・teamLab Forest", funpass: "精選：teamLab 森林美術館", desc: "5F <strong>teamLab Forest</strong> 互動數位藝術約 1 小時，用九州 FunPASS 精選額度，入口掃 App 的 QR Code 入場；頂樓「絶景 3 兄弟」高空滑梯與攀爬設施另購票、自由選擇。營業時間與票價以官網為準。" },
            { time: "16:30～16:45", title: "步行至福岡塔", desc: "沿海濱步行約 10～15 分鐘。" },
            { time: "16:45～18:15", title: "福岡塔夕陽與夜景", funpass: "必遊：福岡塔", desc: "上 123 m 展望台，一次看白天、夕陽（2 月初約 17:45 日落）與夜景（九州 FunPASS 必遊可用）。旁邊的百道濱海灘可順道拍照。" },
            { time: "18:15～18:30", title: "福岡塔 ➤ MARK IS 福岡ももち", desc: "步行約 15 分鐘（位於 PayPay 巨蛋南側）。" },
            { time: "18:30～20:00", title: "MARK IS 福岡ももち晚餐", desc: "3F 美食廣場「ももキチ」有博多拉麵（如博多屋台 一幸舍）、迴轉壽司、烏龍麵與定食，座位多、7 人好找位子，各自點餐也方便；餐廳約營業至 21:00，以官網為準。" },
            { time: "20:00～20:30", title: "唐人町站 ➤ 博多回飯店", desc: "步行約 10 分鐘到地下鐵唐人町站，搭空港線往福岡空港方向直達博多站約 10 分鐘。" }
        ]
    },
    7: {
        mode: "public", title: "太宰府天滿宮・九州國立博物館・LaLaport 鋼彈夜景", route: "博多巴士總站 ➤ 太宰府天滿宮 ➤ 九州國立博物館 ➤ 西鐵大橋 ➤ LaLaport 福岡 ➤ 博多",
        mileage: "太宰府巴士「旅人」＋西鐵電車＋巴士", time: "博多至太宰府約 45 分鐘；太宰府至 LaLaport 約 1 小時", toll: "巴士與西鐵車資、九州國立博物館門票（九州 FunPASS 可用）",
        image: "images/day8-dazaifu.png", imageAlt: "冬季太宰府天滿宮",
        tip: "上午走太宰府與九州國立博物館（週一休館，2/2 週二有開），下午到 LaLaport 逛街，晚上看實物大 ν 鋼彈夜間點燈與影像演出（19:00／19:30／20:00／20:30／21:00）。演出可能因維修或活動調整，出發前請查<a href='https://rx93ff-gundam-statue.jp/' target='_blank' rel='noopener'>鋼彈立像官網 🔗</a>與 <a href='https://mitsui-shopping-park.com/lalaport/fukuoka/' target='_blank' rel='noopener'>LaLaport 福岡官網 🔗</a>。",
        meals: { breakfast: "福岡飯店", lunch: "一蘭拉麵 太宰府參道店（合格拉麵）／なみ満 親子丼・蕎麥麵", dinner: "LaLaport 福岡美食街" },
        accommodation: "福岡博多（第三晚）<br><strong>HOTEL FORZA HAKATAEKI CHIKUSHI-GUCHI（Agoda）</strong>・<a href='https://maps.app.goo.gl/MjMntMRrrZUNfpyEA' target='_blank' rel='noopener'>Google Maps 導航 📍</a>", parkingSpots: [],
        timeline: [
            { time: "08:30～09:15", title: "博多巴士總站 ➤ 太宰府", desc: "在博多巴士總站搭西鐵太宰府直達巴士「旅人」，經福岡機場國際線，約 45 分鐘到太宰府。" },
            { time: "09:15～11:15", title: "太宰府天滿宮", desc: "逛表參道、參拜本殿，2 月初梅花開始開放；吃現烤梅枝餅，看隈研吾設計的木條星巴克。" },
            { time: "11:15～12:30", title: "九州國立博物館", funpass: "必遊：九州國立博物館", desc: "從天滿宮旁的「虹之隧道」電扶梯與動態步道直接進館，看亞洲交流史常設展（九州 FunPASS 必遊可用）；約 1 小時。" },
            { time: "12:30～13:30", title: "午餐：一蘭拉麵 太宰府參道店 🍜", desc: "<a href='https://www.google.com/maps/search/?api=1&query=一蘭+太宰府参道店' target='_blank' rel='noopener'>一蘭 太宰府參道店 📍</a>是全日本唯一販售「合格拉麵」的分店：使用 59 公分長的「合格麵」，裝在五角形開運碗裡，充滿祝福學子考運的巧思。午餐時段可能排隊。<br>另一選擇：<a href='https://www.google.com/maps/search/?api=1&query=縁結び食堂+蕎麦処+なみ満+太宰府' target='_blank' rel='noopener'>縁結び食堂 蕎麦処 なみ満 📍</a>，隱身在百年古民家巷弄的蕎麥麵與親子丼名店，以滑嫩「ふわとろ親子丼」和手工蕎麥麵受歡迎。<br>飯後逛表參道：<a href='https://www.google.com/maps/search/?api=1&query=福太郎+太宰府店' target='_blank' rel='noopener'>福太郎 太宰府店 📍</a>以明太子仙貝聞名，適合買伴手禮；店外每日限量販售現烤明太子飯糰，醬油焦香四溢，想吃要早點去。" },
            { time: "13:30～14:30", title: "太宰府 ➤ LaLaport 福岡", desc: "西鐵太宰府站搭電車，在二日市轉天神大牟田線到大橋站，再轉直達巴士約 10 分鐘到 LaLaport。" },
            { time: "14:30～18:00", title: "LaLaport 福岡・GUNDAM SIDE-F", desc: "先拍白天的實物大 ν 鋼彈全身照，逛 GUNDAM SIDE-F 官方商店（福岡限定鋼彈模型與周邊）；之後自由購物，UNIQLO、松本清、JUMP SHOP 等約 220 間店。" },
            { time: "18:00～19:00", title: "LaLaport 美食街晚餐", desc: "九州最大規模之一的美食街，座位多、7 人各自點餐方便。" },
            { time: "19:00～21:00", title: "ν 鋼彈夜間點燈與影像演出", desc: "演出場次：<strong>19:00／19:30／20:00／20:30／21:00</strong>，每 30 分鐘一場。晚餐後先看 19:00 場，想再看可留到 20:00 或 20:30 場再回飯店。出發前請再到<a href='https://rx93ff-gundam-statue.jp/' target='_blank' rel='noopener'>實物大 ν 鋼彈立像官網 🔗</a>確認當天時刻。" },
            { time: "看完演出後", title: "LaLaport ➤ 博多回飯店", desc: "搭西鐵巴士往博多站約 20 分鐘；或步行約 9 分鐘到 JR 竹下站，搭鹿兒島本線一站回博多。大型採購與行李整理留到 Day 8 晚上。" }
        ]
    },
    8: {
        mode: "public", title: "門司港復古・小倉城・櫛田神社節分", route: "博多 ➤ 小倉（新幹線）➤ 門司港 ➤ 小倉城 ➤ 博多（新幹線）➤ 櫛田神社 ➤ Canal City 博多",
        mileage: "山陽新幹線＋JR 在來線＋步行", time: "博多至小倉新幹線約 15 分鐘；小倉至門司港約 13 分鐘", toll: "交通每人約 ¥5,210（新幹線 ¥2,160 × 2、JR ¥340 × 2、地下鐵 ¥210）；景點用九州 FunPASS",
        image: "images/day7.png", imageAlt: "門司港復古街區與海港",
        tip: "班次為 2027/2/3（三）時刻，查詢日 2026/12/28，出發前請再確認。博多至小倉搭山陽新幹線自由席（約 15 分鐘，比特急ソニック快約 30 分鐘、每人只多約 ¥250～430）。2/3 是節分，傍晚回博多趕上櫛田神社撒豆；2026 年撒豆為 10:00～16:00 每 30 分鐘一場，2027 年時刻請以神社公告為準。晚上留給 Canal City／天神購物與整理行李。",
        meals: { breakfast: "福岡飯店", lunch: "門司港焗烤咖哩（焼きカレー）", dinner: "Canal City 博多／天神" },
        accommodation: "福岡博多（第四晚）<br><strong>HOTEL FORZA HAKATAEKI CHIKUSHI-GUCHI（Agoda）</strong>・<a href='https://maps.app.goo.gl/MjMntMRrrZUNfpyEA' target='_blank' rel='noopener'>Google Maps 導航 📍</a>", parkingSpots: [],
        timeline: [
            { time: "08:36～08:51", title: "博多 ➤ 小倉（新幹線 希望號 のぞみ14 號）", desc: "博多站始發、13 號月台，自由席較容易坐在一起；單程 ¥2,160（乘車券＋自由席特急券），在博多站售票機一次買好來回。08:20 前到站買票；備用車次 08:48 回聲號 こだま946 號。" },
            { time: "09:05～09:20", title: "小倉 ➤ 門司港（JR 鹿兒島本線）", desc: "2 號月台，¥340，可刷 IC 卡，門司港站是終點站；換月台夠快的話，可搭 08:59 的車（4 號月台，09:14 到）。" },
            { time: "09:20～11:15", title: "門司港懷舊區", funpass: "必遊：關門海峽博物館、門司港懷舊展望室等", desc: "門司港站（重要文化財）、舊門司三井俱樂部、舊大阪商船、藍翼吊橋；用九州 FunPASS 進關門海峽博物館與門司港懷舊展望室。冬季海邊風大，請準備防風外套。" },
            { time: "11:15～12:10", title: "門司港焗烤咖哩午餐", desc: "門司港名物「焼きカレー」，熱門店中午會排隊，建議 11:15 就入店；12:10 前吃完，走回門司港站。" },
            { time: "12:23～12:37", title: "門司港 ➤ 小倉（JR 區間快速）", desc: "門司港站始發，¥340；下車後步行約 16 分鐘到小倉城。下一班是 12:48（13:01 到），搭這班的話小倉城要縮短約 25 分鐘。" },
            { time: "12:55～14:00", title: "小倉城・小倉城庭園", funpass: "必遊：小倉城", desc: "用九州 FunPASS 參觀小倉城，約 1 小時；時間有剩再看庭園，14:00 準時離開。" },
            { time: "14:00～14:20", title: "步行回小倉站", desc: "約 1.2 km、16 分鐘；到站後直接進新幹線月台。" },
            { time: "14:34～14:51", title: "小倉 ➤ 博多（新幹線 回聲號 こだま947 號）", desc: "11 號月台，自由席 ¥2,160。備用車次：14:43 櫻花號 さくら755 號（12 號月台，14:59 到）。到博多後搭地下鐵空港線 15:05 的車，1 站到祇園（¥210），步行約 6 分鐘到櫛田神社。" },
            { time: "15:15～16:15", title: "櫛田神社節分大祭 👹", desc: "<a href='https://www.google.com/maps/search/?api=1&query=櫛田神社' target='_blank' rel='noopener'>櫛田神社 📍</a>節分期間設置高 5.3 公尺、日本最大的「大お多福面」，從張開的嘴穿過參拜祈福；2/3 當天有撒豆儀式，目標 15:30 場，16:00 場當備用（依 2026 年 10:00～16:00 每 30 分鐘一場推估，2027 年請以公告為準）。" },
            { time: "16:30 起", title: "Canal City 博多／天神購物與晚餐", desc: "Canal City 就在櫛田神社旁，最後一晚完整保留給藥妝、百貨與伴手禮採買，晚餐後回飯店整理行李。" }
        ]
    },
    9: {
        mode: "flight", title: "柳橋市場・天神採買 ➤ 機場 ➤ 第一組返台", route: "飯店 ➤ 柳橋連合市場 ➤ 天神 ➤ 飯店 ➤ 福岡機場 ➤ 桃園",
        mileage: "地下鐵七隈線＋步行；博多站筑紫口直達巴士", time: "博多至國際線直達巴士約 15～25 分鐘", toll: "地下鐵與機場巴士車資",
        image: "images/day9-fukuoka-airport.png", imageAlt: "福岡機場返台",
        tip: "第一組 JX841 <strong>19:10</strong> 起飛，請在 <strong>17:00 前到國際線航廈</strong>。國際線航廈與地下鐵站不在同一棟，搭直達巴士最省事；巴士若大排長龍，改搭地下鐵到福岡空港站再轉免費接駁車。第二組留在福岡，2/6 搭 CI0117 返台。",
        meals: { breakfast: "福岡飯店", lunch: "柳橋市場海鮮或天神餐廳", dinner: "第一組：機場或機上／第二組：福岡市區" },
        accommodation: "第一組：返台<br>第二組：續住同一間飯店兩晚（2/4～2/6）<br><strong>HOTEL FORZA HAKATAEKI CHIKUSHI-GUCHI</strong>・<a href='https://maps.app.goo.gl/MjMntMRrrZUNfpyEA' target='_blank' rel='noopener'>Google Maps 導航 📍</a>", parkingSpots: [],
        timeline: [
            { time: "09:00～09:30", title: "退房・寄放行李", desc: "先整理好託運行李再退房，行李寄放飯店，輕裝出門。" },
            { time: "09:30～11:15", title: "柳橋連合市場", desc: "從博多站搭地下鐵七隈線到渡辺通站，步行約 3 分鐘到<a href='https://www.google.com/maps/search/?api=1&query=柳橋連合市場' target='_blank' rel='noopener'>柳橋連合市場 📍</a>。看海鮮攤、吃小吃；市場週日與國定假日休息，2/4 是週四，各店營業時間不同。" },
            { time: "11:15～15:30", title: "天神午餐・最後採買", desc: "步行或搭七隈線一站到天神南站，在天神地下街與百貨吃午餐、補買伴手禮。液體類（醬料、明太子等）請放託運行李。" },
            { time: "15:30～16:15", title: "回飯店拿行李", desc: "從天神搭地下鐵空港線回博多站，回飯店領行李，把採買的東西收進託運行李。" },
            { time: "16:15～17:00", title: "博多站筑紫口 ➤ 福岡機場國際線", desc: "在筑紫口搭直達國際線的巴士，約 15～25 分鐘；乘車處與班次出發前請再查西鐵巴士。" },
            { time: "17:00～19:10", title: "報到・免稅購物・第一組返台", desc: "第一組搭 JX841，19:10 起飛、20:50 抵達桃園。" }
        ]
    }
};

// Geographic stops for the map shown below each daily schedule.
const dailyMapStops = {
    1: [
        { name: "福岡機場國際線航廈", lat: 33.5848, lng: 130.4443 },
        { name: "地下鐵福岡空港站", lat: 33.5973, lng: 130.4482 },
        { name: "博多站", lat: 33.5900, lng: 130.4199 },
        { name: "JR九州飯店 Blossom博多中央", lat: 33.5900, lng: 130.4180 },
        { name: "福岡皇家花園飯店", lat: 33.5907, lng: 130.4154 }
    ],
    2: [
        { name: "博多站", lat: 33.5900, lng: 130.4199 },
        { name: "熊本站", lat: 32.7903, lng: 130.6890, via: "hakata_kumamoto" },
        { name: "熊本城", lat: 32.8069, lng: 130.7049 },
        { name: "Candeo Hotels 熊本新市街", lat: 32.7986, lng: 130.7062 }
    ],
    3: [
        { name: "Candeo Hotels 熊本新市街", lat: 32.7986, lng: 130.7062 },
        { name: "熊本熊廣場", lat: 32.8019, lng: 130.7124 },
        { name: "水前寺成趣園", lat: 32.7907, lng: 130.7349 },
        { name: "上通・下通", lat: 32.8040, lng: 130.7100 }
    ],
    4: [
        { name: "Candeo Hotels 熊本新市街", lat: 32.7986, lng: 130.7062 },
        { name: "高千穗峽", lat: 32.7016, lng: 131.3006 },
        { name: "草千里ヶ濱", lat: 32.8815, lng: 131.0535 },
        { name: "湯布院燈之宿（由布院）", lat: 33.2661, lng: 131.3632 }
    ],
    5: [
        { name: "湯布院燈之宿（由布院）", lat: 33.2661, lng: 131.3632 },
        { name: "金鱗湖", lat: 33.2668, lng: 131.3692 },
        { name: "血之池／龍卷地獄", lat: 33.3271, lng: 131.4787 },
        { name: "鐵輪地獄蒸", lat: 33.3160, lng: 131.4768 },
        { name: "湯煙展望台", lat: 33.3157, lng: 131.4853 },
        { name: "海地獄", lat: 33.3168, lng: 131.4687 },
        { name: "HOTEL FORZA 博多駅筑紫口", lat: 33.5911, lng: 130.4219 }
    ],
    6: [
        { name: "HOTEL FORZA 博多駅筑紫口", lat: 33.5911, lng: 130.4219 },
        { name: "舞鶴公園・福岡城跡", lat: 33.5846, lng: 130.3827 },
        { name: "大濠公園", lat: 33.5861, lng: 130.3764 },
        { name: "唐人町商店街", lat: 33.5902, lng: 130.3702 },
        { name: "BOSS E・ZO FUKUOKA", lat: 33.5950, lng: 130.3638 },
        { name: "福岡塔", lat: 33.5933, lng: 130.3515 },
        { name: "MARK IS 福岡ももち", lat: 33.5923, lng: 130.3639 }
    ],
    7: [
        { name: "博多巴士總站", lat: 33.5916, lng: 130.4199 },
        { name: "太宰府天滿宮", lat: 33.5213, lng: 130.5353 },
        { name: "九州國立博物館", lat: 33.5182, lng: 130.5385 },
        { name: "西鐵大橋站", lat: 33.5593, lng: 130.4270 },
        { name: "LaLaport 福岡", lat: 33.5648, lng: 130.4403 },
        { name: "HOTEL FORZA 博多駅筑紫口", lat: 33.5911, lng: 130.4219 }
    ],
    8: [
        { name: "博多站", lat: 33.5900, lng: 130.4199 },
        { name: "小倉站", lat: 33.8866, lng: 130.8826, via: "shinkansen_hakata_kokura" },
        { name: "門司港", lat: 33.9451, lng: 130.9615, via: "kokura_mojiko" },
        { name: "小倉城", lat: 33.8844, lng: 130.8743, via: "mojiko_kokura" },
        { name: "博多站", lat: 33.5900, lng: 130.4199, via: "shinkansen_kokura_hakata" },
        { name: "櫛田神社", lat: 33.5931, lng: 130.4107 },
        { name: "Canal City 博多", lat: 33.5897, lng: 130.4111 }
    ],
    9: [
        { name: "HOTEL FORZA 博多駅筑紫口", lat: 33.5911, lng: 130.4219 },
        { name: "柳橋連合市場", lat: 33.5830, lng: 130.4084 },
        { name: "天神", lat: 33.5903, lng: 130.3990 },
        { name: "HOTEL FORZA 博多駅筑紫口", lat: 33.5911, lng: 130.4219 },
        { name: "福岡機場國際線航廈", lat: 33.5848, lng: 130.4443 }
    ]
};

// Rail track geometry (from OpenStreetMap) for legs taken by train; other legs follow roads.
const railPaths = {
    hakata_kumamoto: [[33.5898,130.4208],[33.5835,130.4206],[33.5802,130.4215],[33.5672,130.4331],[33.5588,130.4366],[33.5544,130.4366],[33.5424,130.4336],[33.5332,130.4325],[33.529,130.4332],[33.5043,130.4405],[33.4918,130.446],[33.4858,130.4477],[33.4775,130.4478],[33.4648,130.4452],[33.4582,130.4445],[33.4445,130.4444],[33.4344,130.446],[33.4262,130.4491],[33.4198,130.4528],[33.3858,130.4816],[33.3635,130.4951],[33.3577,130.4965],[33.346,130.4962],[33.3313,130.4969],[33.3238,130.5004],[33.3102,130.5032],[33.2865,130.5036],[33.2629,130.5029],[33.2509,130.5014],[33.2278,130.5006],[33.1752,130.4922],[33.144,130.494],[33.1124,130.4899],[33.0975,130.4866],[33.0916,130.4859],[33.0806,130.4867],[33.0504,130.4937],[33.0389,130.4991],[32.9827,130.5374],[32.9465,130.5693],[32.939,130.5785],[32.9227,130.6065],[32.8705,130.6691],[32.8654,130.6741],[32.8599,130.6778],[32.8215,130.6994],[32.8186,130.6993],[32.8062,130.6946],[32.796,130.6932],[32.7906,130.6889]],
    shinkansen_hakata_kokura: [[33.5898,130.421],[33.6018,130.4219],[33.6064,130.4241],[33.6103,130.4274],[33.613,130.431],[33.6297,130.4597],[33.6507,130.4833],[33.6673,130.5043],[33.6727,130.5122],[33.7119,130.5824],[33.7231,130.5964],[33.7285,130.6051],[33.7331,130.6163],[33.7402,130.6427],[33.7453,130.6545],[33.7521,130.6641],[33.7688,130.6829],[33.7764,130.6954],[33.7804,130.7047],[33.7846,130.7221],[33.7887,130.7309],[33.7946,130.7379],[33.8126,130.7522],[33.8213,130.7599],[33.8293,130.7679],[33.8359,130.7756],[33.8454,130.7892],[33.8679,130.8268],[33.8848,130.8486],[33.8885,130.8568],[33.8901,130.8638],[33.8899,130.8684],[33.8872,130.8828]],
    shinkansen_kokura_hakata: [[33.8872,130.8828],[33.8899,130.8684],[33.8901,130.8638],[33.8885,130.8568],[33.8848,130.8486],[33.8679,130.8268],[33.8454,130.7892],[33.8359,130.7756],[33.8293,130.7679],[33.8213,130.7599],[33.8126,130.7522],[33.7946,130.7379],[33.7887,130.7309],[33.7846,130.7221],[33.7804,130.7047],[33.7764,130.6954],[33.7688,130.6829],[33.7521,130.6641],[33.7453,130.6545],[33.7402,130.6427],[33.7331,130.6163],[33.7285,130.6051],[33.7231,130.5964],[33.7119,130.5824],[33.6727,130.5122],[33.6673,130.5043],[33.6507,130.4833],[33.6297,130.4597],[33.613,130.431],[33.6103,130.4274],[33.6064,130.4241],[33.6018,130.4219],[33.5898,130.421]],
    kokura_mojiko: [[33.8869,130.8823],[33.8845,130.8894],[33.8843,130.8931],[33.8867,130.899],[33.8897,130.9023],[33.8914,130.9055],[33.8922,130.9107],[33.8921,130.9175],[33.8932,130.9203],[33.901,130.9301],[33.9081,130.9356],[33.9187,130.9397],[33.9252,130.9434],[33.9302,130.9436],[33.937,130.9475],[33.9419,130.9578],[33.9448,130.9613]],
    mojiko_kokura: [[33.9448,130.9613],[33.9419,130.9578],[33.937,130.9475],[33.9302,130.9436],[33.9252,130.9434],[33.9187,130.9397],[33.9081,130.9356],[33.901,130.9301],[33.8932,130.9203],[33.8921,130.9175],[33.8922,130.9107],[33.8914,130.9055],[33.8897,130.9023],[33.8867,130.899],[33.8843,130.8931],[33.8845,130.8894],[33.8869,130.8823]]
};

// --- 4. Initialize DOM Elements ---
document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const header = document.querySelector('.main-header');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const itineraryTabs = document.getElementById('itineraryTabs');
    const itineraryContent = document.getElementById('itineraryContent');
    const checklistProgress = document.getElementById('progressBar');
    const checklistProgressText = document.getElementById('progressText');
    const resetChecklistBtn = document.getElementById('resetChecklistBtn');
    const copyrightYear = document.getElementById('copyrightYear');

    // Set Copyright Year Automatically
    if (copyrightYear) {
        copyrightYear.textContent = new Date().getFullYear();
    }

    // --- 3. Scroll Header Effect & Scroll Spy ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        syncNavActiveState();
    });

    function syncNavActiveState() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        let currentSectionId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    }

    // --- 4. Mobile Menu Toggle ---
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'ri-close-line';
                mobileMenuBtn.setAttribute('aria-expanded', 'true');
                mobileMenuBtn.setAttribute('aria-label', '關閉選單');
            } else {
                icon.className = 'ri-menu-4-line';
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileMenuBtn.setAttribute('aria-label', '開啟選單');
            }
        });

        // Close menu when clicking nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.className = 'ri-menu-4-line';
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileMenuBtn.setAttribute('aria-label', '開啟選單');
            });
        });
    }

    // --- 5. Interactive Itinerary Day Switcher ---
    if (itineraryTabs && itineraryContent) {
        const tabBtns = itineraryTabs.querySelectorAll('.tab-btn');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const day = btn.getAttribute('data-day');

                // Set active tab styling
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Update Map Pins highlight active day
                updateMapActivePin(day);

                // Render Day Panel
                renderItineraryDay(day);
            });
        });
    }

    function updateMapActivePin(day) {
        const pins = document.querySelectorAll('.map-pin');
        pins.forEach(pin => {
            pin.classList.remove('active');
            if (pin.getAttribute('data-day') === day) {
                pin.classList.add('active');
            }
        });
    }

    // Render new content into itinerary area with transition
    function renderItineraryDay(dayNum) {
        const data = activeItineraryData[dayNum];
        if (!data) return;

        // Build Timeline Items HTML
        let timelineHtml = '';
        data.timeline.forEach(item => {
            const transportDetails = item.type === 'transport' ? `
                <div class="timeline-transport-card">
                    <h5><i class="${item.detailIcon || 'ri-bank-card-line'}"></i> ${item.detailTitle || '地下鐵付款方式'}</h5>
                    <ul>
                        ${item.payments.map(payment => `<li>${payment}</li>`).join('')}
                    </ul>
                    <small><i class="ri-information-line"></i> ${item.note}</small>
                </div>
            ` : '';
            timelineHtml += `
                <li class="${item.type === 'transport' ? 'transport-timeline-item' : ''}">
                    <span class="time">${item.time}</span>
                    <div class="timeline-body">
                        <h4>${item.title}${item.funpass ? `<a href="#funpass" class="funpass-badge" title="可用九州 FunPASS｜${item.funpass}"><img src="images/funpass-logo.png" alt="可用九州 FunPASS"></a>` : ''}</h4>
                        <p>${item.desc}</p>
                        ${transportDetails}
                    </div>
                </li>
            `;
        });

        // Display transport details by the actual mode used that day.
        const modeIcons = { public: 'ri-train-line', charter: 'ri-bus-line', flight: 'ri-plane-line' };
        const iconClass = modeIcons[data.mode] || 'ri-route-line';
        const transitLabel = '交通方式：';
        const durationLabel = '移動時間：';
        const costLabel = '費用／票券：';
        const costIcon = 'ri-ticket-2-line';

        // Meals HTML
        const mealsHtml = data.meals ? `
            <div class="meals-section">
                <h3><i class="ri-restaurant-2-line"></i> 餐飲建議</h3>
                <div class="meals-grid">
                    <div class="meal-card meal-breakfast">
                        <div class="meal-icon"><i class="ri-sun-line"></i></div>
                        <div class="meal-content">
                            <span class="meal-label">早餐</span>
                            <p class="meal-text">${data.meals.breakfast}</p>
                        </div>
                    </div>
                    <div class="meal-card meal-lunch">
                        <div class="meal-icon"><i class="ri-restaurant-line"></i></div>
                        <div class="meal-content">
                            <span class="meal-label">午餐</span>
                            <p class="meal-text">${data.meals.lunch}</p>
                        </div>
                    </div>
                    <div class="meal-card meal-dinner">
                        <div class="meal-icon"><i class="ri-moon-line"></i></div>
                        <div class="meal-content">
                            <span class="meal-label">晚餐</span>
                            <p class="meal-text">${data.meals.dinner}</p>
                        </div>
                    </div>
                </div>
            </div>
        ` : '';

        // Accommodation HTML
        const accommodationHtml = data.accommodation ? `
            <div class="accommodation-section">
                <h3><i class="ri-hotel-bed-line"></i> 住宿</h3>
                <div class="accommodation-card">
                    <i class="ri-map-pin-2-line accom-icon"></i>
                    <p>${data.accommodation}</p>
                </div>
            </div>
        ` : '';

        // Parking Spots / MapCode HTML
        const parkingSpotsHtml = data.parkingSpots && data.parkingSpots.length > 0 ? `
            <div class="parking-section">
                <h3><i class="ri-parking-box-line"></i> 停車點 MapCode</h3>
                <div class="parking-spots-grid">
                    ${data.parkingSpots.map(spot => `
                        <div class="parking-spot-item">
                            <span class="parking-spot-name">${spot.name}</span>
                            <code class="parking-spot-code">${spot.mapcode}</code>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : '';

        // Geographic map displayed after the daily timeline.
        const routeMapHtml = `
            <div class="daily-route-map-card">
                <div class="daily-route-map-heading">
                    <i class="ri-map-2-line"></i>
                    <div>
                        <h4>實際路線圖</h4>
                        <p>道路依導航服務繪製；新幹線／JR 依實際軌道繪製</p>
                    </div>
                </div>
                <div id="dailyRouteMap" class="daily-route-map-canvas" role="img" aria-label="Day ${dayNum} 地理路線圖"></div>
            </div>
        `;

        // Date labels for each day
        const dayDates = { 1:'1/27', 2:'1/28', 3:'1/29', 4:'1/30', 5:'1/31', 6:'2/1', 7:'2/2', 8:'2/3', 9:'2/4' };
        const dateLabel = dayDates[dayNum] || '';

        // Panel full template
        const panelHtml = `
            <div class="day-panel active">
                <div class="panel-header">
                    <div class="day-number-badge">Day ${dayNum} <span class="badge-date">(${dateLabel})</span></div>
                    <div class="panel-meta">
                        <h2>${data.title}</h2>
                        <p class="route-line"><i class="ri-route-line"></i> 路線：${data.route}</p>
                    </div>
                </div>

                <div class="panel-grid">
                    <div class="panel-info">
                        <div class="info-card-row">
                            <div class="info-tag"><i class="${iconClass}"></i> ${transitLabel}${data.mileage}</div>
                            <div class="info-tag"><i class="ri-time-line"></i> ${durationLabel}${data.time}</div>
                            <div class="info-tag"><i class="${costIcon}"></i> ${costLabel}${data.toll}</div>
                        </div>

                        <h3>本日行程排程</h3>
                        <ul class="timeline-list">
                            ${timelineHtml}
                        </ul>
                        ${routeMapHtml}
                    </div>

                    <div class="panel-visual">
                        <div class="card-visual-image placeholder-img" style="background-image: linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.7) 100%), url('${data.image}'); background-size: cover; background-position: center; min-height: 220px; display: flex; align-items: flex-end; padding: 20px; text-shadow: 0 2px 4px rgba(0,0,0,0.8); border: none;">
                            <span style="color: #ffffff; font-weight: 700; font-size: 1rem;"><i class="ri-camera-lens-line" style="opacity: 1; display: inline; margin-right: 6px;"></i>${data.imageAlt}</span>
                        </div>
                        <div class="tip-box">
                            <h4><i class="ri-information-line"></i> 本日出行提醒</h4>
                            <p>${data.tip}</p>
                        </div>
                        ${mealsHtml}
                        ${accommodationHtml}
                        ${parkingSpotsHtml}
                    </div>
                </div>
            </div>
        `;

        // Apply HTML and trigger fade in animation
        itineraryContent.innerHTML = panelHtml;
        renderDailyRouteMap(dayNum);
    }

    // Rail legs use stored track geometry; other legs follow roads, falling back to a straight line.
    async function getLegPath(from, to) {
        const start = [from.lat, from.lng];
        const end = [to.lat, to.lng];
        if (to.via && railPaths[to.via]) return [start, ...railPaths[to.via], end];

        const routeUrl = `https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson&steps=false`;
        try {
            const response = await fetch(routeUrl);
            if (response.ok) {
                const routeData = await response.json();
                const roadCoordinates = routeData.routes?.[0]?.geometry?.coordinates;
                if (roadCoordinates && roadCoordinates.length > 1) {
                    return roadCoordinates.map(([lng, lat]) => [lat, lng]);
                }
            }
        } catch (error) {
            console.warn('道路路線載入失敗，改用直線示意。', error);
        }
        return [start, end];
    }

    async function renderDailyRouteMap(dayNum) {
        const stops = dailyMapStops[dayNum] || [];
        const mapElement = document.getElementById('dailyRouteMap');
        if (!mapElement || stops.length === 0 || typeof L === 'undefined') return;

        const map = L.map(mapElement, {
            scrollWheelZoom: false,
            zoomControl: true
        });

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
        }).addTo(map);

        const coordinates = stops.map(stop => [stop.lat, stop.lng]);
        const legs = await Promise.all(stops.slice(1).map((stop, index) => getLegPath(stops[index], stop)));
        const routeCoordinates = legs.length ? legs.flat() : coordinates;

        const routeOutline = L.polyline(routeCoordinates, {
            color: '#ffffff',
            weight: 9,
            opacity: 0.95,
            lineJoin: 'round',
            lineCap: 'round'
        }).addTo(map);

        const routeLine = L.polyline(routeCoordinates, {
            color: '#e91e63',
            weight: 5,
            opacity: 0.95,
            lineJoin: 'round',
            lineCap: 'round'
        }).addTo(map);

        stops.forEach((stop, index) => {
            const markerIcon = L.divIcon({
                className: 'daily-route-marker-wrap',
                html: `<span class="daily-route-marker">${index + 1}</span>`,
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            });
            L.marker([stop.lat, stop.lng], { icon: markerIcon })
                .addTo(map)
                .bindPopup(`<strong>${index + 1}. ${stop.name}</strong>`);
        });

        if (routeCoordinates.length === 1) {
            map.setView(routeCoordinates[0], 12);
        } else {
            map.fitBounds(routeLine.getBounds(), { padding: [30, 30] });
        }

        window.setTimeout(() => map.invalidateSize(), 0);
    }

    // --- 7. Interactive Checklist Progress ---
    const checkboxes = document.querySelectorAll('.todo-check');

    // Load check states from localStorage
    function loadChecklistState() {
        let checkedCount = 0;
        checkboxes.forEach(box => {
            const id = box.getAttribute('data-id');
            const state = localStorage.getItem(`chk-${id}`) === 'true';
            box.checked = state;
            if (state) checkedCount++;
        });
        updateProgressBar(checkedCount);
    }

    function saveChecklistState(box) {
        const id = box.getAttribute('data-id');
        localStorage.setItem(`chk-${id}`, box.checked);

        // Count checked
        let checkedCount = 0;
        checkboxes.forEach(b => {
            if (b.checked) checkedCount++;
        });
        updateProgressBar(checkedCount);
    }

    function updateProgressBar(checkedCount) {
        const total = checkboxes.length;
        if (total === 0) return;
        const percentage = Math.round((checkedCount / total) * 100);

        if (checklistProgress) {
            checklistProgress.style.width = `${percentage}%`;
        }
        if (checklistProgressText) {
            checklistProgressText.textContent = `${percentage}%`;
        }
    }

    // Event listeners for checklist checkboxes
    checkboxes.forEach(box => {
        box.addEventListener('change', () => {
            saveChecklistState(box);
        });
    });

    // Reset Checklist
    if (resetChecklistBtn) {
        resetChecklistBtn.addEventListener('click', () => {
            if (confirm('確定要重設所有準備清單項目嗎？')) {
                checkboxes.forEach(box => {
                    const id = box.getAttribute('data-id');
                    box.checked = false;
                    localStorage.removeItem(`chk-${id}`);
                });
                updateProgressBar(0);
            }
        });
    }

    // Init Checklist states
    loadChecklistState();

    // Map pin interactivity (sync back to tab switches)
    const mapPins = document.querySelectorAll('.map-pin');
    mapPins.forEach(pin => {
        pin.addEventListener('click', () => {
            const day = pin.getAttribute('data-day');
            const correspondingTab = document.querySelector(`.tab-btn[data-day="${day}"]`);
            if (correspondingTab) {
                correspondingTab.click();

                // Smooth scroll into itinerary section if user clicked from map
                document.getElementById('itinerary').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Auto-render Day 1 from JS data on page load to ensure content is always in sync
    renderItineraryDay(1);
    updateMapActivePin('1');

});
