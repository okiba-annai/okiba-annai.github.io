/* Global SAPANA 受発注 共通データ（会社名・店舗名は公式 sapana-group.com の正式名。2026-12-19本人指定「サパナは正式名にしてね」。店名表示はコード＋正式店舗名、会社名は付けない） 2026-12-19作成
   店舗名は公式サイト（sapana-group.com）確認済みリスト。支店に焼肉屋（YKN）も含む。
   【固定仕様 2026-12-19本人指定】集計の1受注集計と3ピッキングはカレー屋＋焼肉屋共通、
   2店舗×品物はカレー屋だけ（焼肉屋YKNは列にも合計にも入れない）。
   品目は「SAPANA 殿」シート基準57品目。左右＝重い／軽い。順番固定。
   単位・配送曜日・店舗の絞り込みは本人が後で直す前提。直す場所はこのファイルだけ。
   送信先はSAPANA専用Googleフォーム「Global SAPANA 発注受付」（2026-12-19作成・公開済み）。
   回答スプレッドシート連携はForms APIで作れないため、本人がフォーム編集画面の
   「回答」タブからスプレッドシートにリンクする。その後 linkedSheetId を取得して
   下の sheetId に入れ、「リンクを知っている全員が閲覧可」に共有すると集計が読める。 */
var SAPANA = {
  company: "Global SAPANA",
  companyLabel: "Global SAPANA",
  // 配送曜日（0=日,1=月,2=火,3=水,4=木,5=金,6=土）仮置き：火・木・土
  deliveryDays: [2, 4, 6],
  // 送信先（SAPANA専用Googleフォームを作ったら入れる）
  form: { action: "https://docs.google.com/forms/d/e/1FAIpQLSf0mpIh9wNn45e50PKM9hKFOdwyeEhSE54GKC0dES_N9UxhHg/formResponse", entryOrderText: "entry.46649253", entryShop: "entry.1394076258" },
  // 集計が読むスプレッドシートID（専用フォームの回答シート）
  sheetId: "",
  stores: [
    { code: "SDB", name: "水道橋西口店", brand: "Asian Dining & Bar SAPANA", romaji: "Suidobashi", phone: "03-3512-3970" },
    { code: "AKA", name: "赤坂見附店", brand: "Asian Dining & Bar SAPANA", romaji: "Akasaka-Mitsuke", phone: "03-3502-6500" },
    { code: "PAL", name: "パレスサイド店", brand: "Asian Kitchen & Bar SAPANA", romaji: "Palaceside", phone: "03-6269-9447" },
    { code: "YKN", name: "焼肉＆ミートビストロ・サパナ", brand: "Yakiniku & Meat bistro SAPANA", romaji: "Yakiniku Sapana", phone: "03-6812-2957", type: "yakiniku" },
    { code: "KUD", name: "九段下店", brand: "Asian Kitchen & Bar SAPANA", romaji: "Kudanshita", phone: "03-3261-1682" },
    { code: "OTM", name: "大手町店", brand: "Asian Dining & Bar SAPANA", romaji: "Otemachi", phone: "03-6257-5800" },
    { code: "KYB", name: "京橋店", brand: "Bistro Asian Dining & Bar SAPANA Garden", romaji: "Kyobashi", phone: "03-6262-1161" },
    { code: "SOD", name: "袖ヶ浦駅前店", brand: "Cafe & Kitchen Oriental SAPANA", romaji: "Sodegaura (FC)", phone: "0438-75-0100", note: "FC" },
    { code: "OSA", name: "大崎店", brand: "Asian Dining & Bar SAPANA", romaji: "Osaki (FC)", phone: "03-6420-0085", note: "FC" },
    { code: "SIN", name: "品川店", brand: "Asian Dining & Bar SAPANA", romaji: "Shinagawa", phone: "03-6262-1161", note: "2027年1月10日オープン予定" }
  ],
  // [品名, 単位, 刻み, 重い=1/軽い=0, English, नेपाली]
  items: [
    ["キャベツ","個",1,1,"Cabbage","बन्दा"],
    ["玉ねぎ","kg",1,1,"Onion","प्याज"],
    ["じゃが芋","kg",1,1,"Potato","आलु"],
    ["チンゲン菜","パック",1,1,"Bok choy","चिनियाँ साग"],
    ["ピーマン","kg",0.5,1,"Green pepper","भेडे खुर्सानी"],
    ["ナス","kg",0.5,1,"Eggplant","भान्टा"],
    ["大根","本",1,1,"Daikon radish","मूला"],
    ["人参","kg",1,1,"Carrot","गाँजर"],
    ["トマト","ケース",0.5,1,"Tomato","गोलभेडा"],
    ["キュウリ","ケース",0.5,1,"Cucumber","काँक्रो"],
    ["レタス","個",1,1,"Lettuce","लेटस"],
    ["サニーレタス","個",1,1,"Sunny lettuce","सनी लेटस"],
    ["セロリー","本",1,1,"Celery","सेरोरी साग"],
    ["にら","パック",1,1,"Garlic chives","लसुनको पात"],
    ["生姜","kg",0.5,1,"Ginger","अदुवा"],
    ["2kgもやし","袋",1,1,"Bean sprouts 2kg","मोयासी"],
    ["黄もやし","パック",1,1,"Soybean sprouts","पहेंलो मोयासी"],
    ["アボカド","個",1,1,"Avocado","आभोकाडो"],
    ["パパイヤ","個",1,1,"Green papaya","हरियो मेवा"],
    ["スペアミント","パック",1,1,"Spearmint","पुदीना"],
    ["ライム","個",1,1,"Lime","हरियो कागती"],
    ["グレープフルーツ","個",1,1,"Grapefruit","भोगटे"],
    ["オレンジ","個",1,1,"Orange","सुन्तला"],
    ["カイワレ","パック",1,1,"Radish sprouts","काइवारे"],
    ["木綿豆腐","パック",1,1,"Firm tofu","तोफु"],
    ["木綿pc","パック",1,1,"Firm tofu pack","तोफु प्याक"],
    ["リンゴ","個",1,1,"Apple","स्याउ"],
    ["空芯菜","パック",1,0,"Water spinach","थाई साग"],
    ["香菜","パック",1,0,"Coriander","हरियो धनियाँ"],
    ["ほうれん草","パック",1,0,"Spinach","पालुङ्गोको साग"],
    ["水菜","パック",1,0,"Mizuna","मीजुना"],
    ["レモン","個",1,0,"Lemon","पहेलो कागती"],
    ["大蒜","パック",1,0,"Garlic","लसुन"],
    ["むきにんにく","パック",1,0,"Peeled garlic","छोडाएको लसुन"],
    ["万能ねぎ","パック",1,0,"Green onion","प्याजको पात"],
    ["プチトマト","パック",1,0,"Cherry tomato","सानो गोलभेडा"],
    ["アスパラ","パック",1,0,"Asparagus","कुरिलो"],
    ["ブロッコリー","個",1,0,"Broccoli","ब्रोकाउली"],
    ["赤ピーマン","kg",0.5,0,"Red pepper","रातो भेडे खुर्सानी"],
    ["タケノコ","個",1,0,"Bamboo shoot","तामा"],
    ["しめじ","パック",1,0,"Shimeji mushroom","सीमेजी च्याउ"],
    ["エノキ","パック",1,0,"Enoki mushroom","एनोकि च्याउ"],
    ["椎茸","パック",1,0,"Shiitake mushroom","सीइताके च्याउ"],
    ["エリンギ","パック",1,0,"King oyster mushroom","एरेङ्गी च्याउ"],
    ["厚揚げ","パック",1,0,"Fried tofu","फ्राई तोफु"],
    ["カボチャ","個",1,0,"Pumpkin","फर्सी"],
    ["赤玉ねぎ","kg",1,0,"Red onion","रातो प्याज"],
    ["いんげん","パック",1,0,"Green beans","स्यू सिमी"],
    ["たくわん","パック",1,0,"Pickled radish","ताकुवान"],
    ["豆苗","パック",1,0,"Pea shoots","मटरको मुना"],
    ["長芋","本",1,0,"Japanese yam","तरुल"],
    ["オクラ","パック",1,0,"Okra","रामतोरियाँ"],
    ["シシトウ","パック",1,0,"Shishito pepper","खुर्सानी हरियो"],
    ["白菜","個",1,0,"Chinese cabbage","चिनियाँ बन्दा"],
    ["長ネギ","パック",1,0,"Long green onion","हरियो प्याज"],
    ["コーン","本",1,0,"Corn","मकै"],
    ["日替わり品","個",1,0,"Daily item","दैनिक सब्जी"]
  ],
  /* 焼肉屋専用の品目リスト（2026-12-19本人指定：焼肉屋は1店だけなので品目は別で揃えている。
     カレー57品目とは別リスト。具体リストは本人が後で渡す。ここに入れるだけで全ページに反映）
     形式は items と同じ [品名, 単位, 刻み, 重い=1/軽い=0, English, नेपाली]。
     1受注集計は合算表示（カレー57＋焼肉専用）、2店舗×品物はカレー屋だけ、
     3ピッキングは店ごと（焼肉屋は焼肉専用品目、カレー屋はカレー57品目）。
     発注フォームも焼肉屋は焼肉専用品目だけ。リストが空の間は焼肉屋もカレー57品目で動く。 */
  yakinikuItems: []
};
/* 全品目（カレー＋焼肉）。各品目の7番目に区分 "curry" / "yakiniku" を付けて返す */
SAPANA.allItems = function () {
  return SAPANA.items.map(function (it) { return it.concat(["curry"]); })
    .concat(SAPANA.yakinikuItems.map(function (it) { return it.concat(["yakiniku"]); }));
};
