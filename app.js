"use strict";
/* ホシミチ・タロット v1.0
- 有料API不使用。すべての処理はブラウザ内で完結します。
- 同じ「生年月日＋日付」では運勢スコアが同じになる決定的シード方式。
- タロット抽選は再実行カウンタをシードに含むため、「もう一度占う」で引き直せます。 */

const MAJOR_ARCANA = [
{name:"愚者", symbol:"✦", keyword:"自由な一歩", up:"新しい始まりに追い風があります。完璧を待たず、軽く試すことが突破口になります。", rev:"勢いだけで進むと足元を見落とします。出発前に持ち物と約束を一度確認してください。"},
{name:"魔術師", symbol:"☿", keyword:"手持ちの活用", up:"すでに持っている道具と経験で十分に始められます。言葉にして伝えることが鍵です。", rev:"準備不足を勢いで隠しがちです。できることとできないことを切り分けましょう。"},
{name:"女教皇", symbol:"☾", keyword:"直感と静けさ", up:"騒がしい情報より、自分の違和感を信じてください。静かな時間が答えを連れてきます。", rev:"考えすぎて動けなくなっています。小さな事実を1つ確認するだけで十分です。"},
{name:"女帝", symbol:"♀", keyword:"実りと受容", up:"育ててきたことが実り始めます。受け取ることを遠慮しないでください。", rev:"与えすぎて疲れが出やすい日です。自分の休息も予定に入れてください。"},
{name:"皇帝", symbol:"♜", keyword:"軸と責任", up:"ルールを決めて守ることが信頼につながります。曖昧な約束を具体化しましょう。", rev:"一人で抱え込む傾向があります。任せられる部分は人に渡してください。"},
{name:"法王", symbol:"♰", keyword:"信頼と伝統", up:"実績のある方法や、信頼できる人の助言が役立ちます。王道が近道です。", rev:"常識に縛られすぎています。目的に合わない慣習は見直して構いません。"},
{name:"恋人", symbol:"♥", keyword:"選択と調和", up:"心が惹かれる選択が正解に近い日です。対話が関係を前に進めます。", rev:"迷いが選択を遅らせています。期限を決めて、決めたら振り返らないことです。"},
{name:"戦車", symbol:"➤", keyword:"前進と集中", up:"集中すれば一気に進みます。目標を1つに絞ることが速度を生みます。", rev:"焦りが空回りを招きます。速度より方向の確認を優先してください。"},
{name:"力", symbol:"∞", keyword:"穏やかな強さ", up:"力ずくではなく、粘り強さと優しさが相手と状況を動かします。", rev:"感情を抑え込みすぎています。短い休息で気持ちをリセットしてください。"},
{name:"隠者", symbol:"✧", keyword:"内省と探求", up:"一人の時間に重要な気づきがあります。調べる・書き出すことが有効です。", rev:"閉じこもりすぎると機会を逃します。信頼できる一人には相談してください。"},
{name:"運命の輪", symbol:"◎", keyword:"流れの転換", up:"流れが変わるタイミングです。来た誘いはまず話を聞いてみてください。", rev:"タイミング待ちの局面です。今は仕組みを整える時期と割り切りましょう。"},
{name:"正義", symbol:"⚖", keyword:"公平と決断", up:"事実に基づいて判断すれば後悔しません。数字と約束を確認してください。", rev:"損得勘定が偏っています。相手の立場でも一度計算し直しましょう。"},
{name:"吊るされた男", symbol:"◇", keyword:"視点の転換", up:"待つこと・見方を変えることが最善策になる日です。違う角度が正解です。", rev:"我慢が長引いています。やめる判断も立派な前進です。"},
{name:"死神", symbol:"✚", keyword:"終わりと再生", up:"手放した先に新しい余白が生まれます。区切りをつける勇気が実ります。", rev:"終わらせるべきことを先延ばししています。小さな区切りから始めてください。"},
{name:"節制", symbol:"♒", keyword:"調整とバランス", up:"混ぜ合わせ、調整することでちょうど良い形になります。極端を避けてください。", rev:"生活リズムの乱れが運気を下げます。睡眠と食事を先に整えましょう。"},
{name:"悪魔", symbol:"♠", keyword:"執着の自覚", up:"やめたい習慣や執着を自覚できれば、今日が断ち切る起点になります。", rev:"依存から抜け出す兆しがあります。環境を変える工夫が効きます。"},
{name:"塔", symbol:"⚡", keyword:"想定外の刷新", up:"想定外の出来事が、古い前提を壊して楽にしてくれます。変化を拒まないでください。", rev:"小さな違和感は見逃さないでください。早めの軌道修正で大事に至りません。"},
{name:"星", symbol:"★", keyword:"希望と回復", up:"希望が戻ってくる日です。理想を言葉にすると協力者が現れます。", rev:"理想と現実の差に落ち込みやすい日です。今日できる最小の一歩で十分です。"},
{name:"月", symbol:"☽", keyword:"不安と想像力", up:"曖昧さの中にヒントがあります。不安は想像力の裏返しと捉えてください。", rev:"誤解が解ける兆しがあります。確認の一言が不安を消します。"},
{name:"太陽", symbol:"☀", keyword:"成功と開放", up:"明るさと素直さが運を呼びます。成果を隠さず共有してください。", rev:"好調でも油断は禁物です。基本の確認が成功を持続させます。"},
{name:"審判", symbol:"♫", keyword:"再起と決断", up:"過去の経験が再び活きる場面があります。声がかかったら応えてください。", rev:"過去を引きずっています。学びだけ残して、感情は置いていきましょう。"},
{name:"世界", symbol:"⬢", keyword:"完成と到達", up:"一つのサイクルが完成します。達成を認め、次の目標を設定する日です。", rev:"あと一歩で完成です。最後の詰めを丁寧に行えば形になります。"}
];

const CATEGORIES = {
love:{label:"恋愛", focus:"相手の反応を待つ時間と、自分から動く時間のバランス", action:"気持ちを短い一文で伝える、または返信を急かさず今日は様子を見るなど、相手を尊重する小さな行動を1つだけ実行してください。", caution:"相手の沈黙を悪い意味に決めつけないこと。不安からの連投は避けてください。"},
work:{label:"仕事", focus:"優先順位を1つに絞り、終わらせる経験を積むこと", action:"今日のタスクを1つだけ選び、25分だけ集中して前に進めてください。進捗は短く共有すると信頼が上がります。", caution:"新しいツールの導入や大きな方針転換は今日は避け、既存の仕事を終わらせることを優先してください。"},
money:{label:"金運", focus:"出ていくお金の見える化と、小さな固定費の見直し", action:"使っていない定期支払いを1件だけ確認してください。買いたい物は今日はカートに入れるだけにし、購入は明日判断してください。", caution:"占いを投資やギャンブルの判断根拠にしないでください。大きな支出は数字を紙に書いてから決めてください。"},
relations:{label:"人間関係", focus:"相手の立場を先に想像し、確認の一言を添えること", action:"感謝か確認の一言を、短く具体的に伝えてください。誤解は想像で埋めず、質問の形で確かめることが有効です。", caution:"噂話や憶測の共有は避けてください。疲れているときの大事な話し合いは延期が正解です。"},
today:{label:"今日の運勢", focus:"流れに逆らわず、できることを丁寧にこなすこと", action:"午前中に一番軽いタスクを1つ片付けて、流れを作ってください。小さな完了が今日全体の追い風になります。", caution:"予定を詰め込みすぎないこと。余白が幸運の入り口になります。"}
};

/* 深掘り鑑定（有料プラン候補の中身）: カテゴリ別の深掘り文と1週間プラン。
   すべてルールベースで、カード名・キーワード・運勢帯を差し込んで生成します。 */
const DEEP = {
  love:{deep:"恋愛では、相手の気持ちを当てることより、自分の気持ちを相手に届く形に翻訳することが本体です。現在のカード「{present}」は「{keyword}」を示しています。好意があるなら小さく、曖昧なら距離を置く形で、態度を一致させることが関係を前に進めます。", steps:["Day1-2: 自分の本音を3行だけ書き出す（相手への要求と、自分の希望を分けて書く）","Day3-5: 書き出した希望のうち1つだけを、短い一文で相手に伝える","Day6-7: 相手の反応を評価せず、自分の態度が一致していたかだけを振り返る"]},
  work:{deep:"仕事では、能力よりも「何を終わらせるか」の宣言が評価を決める時期です。現在のカード「{present}」は「{keyword}」を示しています。抱えているタスクを棚卸しし、完了条件を言葉にできるものを先に終わらせることで、周囲の信頼と次の機会が連動して動き出します。", steps:["Day1-2: 抱えているタスクを書き出し、完了条件を1行で言えるものに印をつける","Day3-5: 印をつけたタスクを1つ完了させ、進捗と結果を短く共有する","Day6-7: 残タスクの優先順位を組み直し、やらないことを1つ決める"]},
  money:{deep:"金運は、収入の大きさより「把握できている感覚」で安定します。現在のカード「{present}」は「{keyword}」を示しています。今週は増やす行動より、固定費と衝動支出の見える化が先です。数字が見えると、不安由来の支出が自然に減ります。", steps:["Day1-2: 定期支払いの一覧を作り、使っていないものを1件止める候補にする","Day3-5: 欲しい物リストは買わずに記録だけし、金額の合計を眺める","Day6-7: 今週の支出を3分類（必要/投資/気分）して割合を確認する"]},
  relations:{deep:"人間関係の詰まりは、多くの場合、悪意ではなく情報不足から生まれます。現在のカード「{present}」は「{keyword}」を示しています。推測で相手を評価する前に、確認の質問を1つ挟むことで、関係の温度は大きく変わります。", steps:["Day1-2: 気になっている相手について、事実と推測を分けて書き出す","Day3-5: 推測の部分を、質問の形で相手に1つだけ確認する","Day6-7: 感謝か近況の連絡を短く送り、関係を日常に戻す"]},
  today:{deep:"今日の運勢を深く読むと、鍵は大きな決断ではなく、流れの作り方にあります。現在のカード「{present}」は「{keyword}」を示しています。小さな完了を午前中に作ると、その勢いが午後以降の判断と対人面に波及します。", steps:["Day1-2: 一番軽いタスクを午前中に1つ完了させ、流れを作る","Day3-5: 先延ばししていた連絡や手続きを1件だけ片付ける","Day6-7: 今週うまくいった小さな行動を1つ選び、来週も続ける形に整える"]}
};

function scoreBand(score){
  if (score >= 85) return {name:"追い風", text:"運勢は追い風の帯域です。守りより、試す・伝える・申し出るといった能動的な行動が結果に直結しやすい時期です。"};
  if (score >= 70) return {name:"安定と調整", text:"運勢は安定と調整の帯域です。大きな賭けではなく、順序と配分を整えることで成果が積み上がります。"};
  return {name:"立て直し", text:"運勢は立て直しの帯域です。新しいことを増やすより、睡眠・予定・支出といった土台を整えることが先で、それが最短の回復ルートです。"};
}

function computeDeepReading(reading, input){
  const picked = reading.picked;
  const band = scoreBand(reading.score);
  const reversedCards = picked.filter(p=>p.reversed);
  const theme = "テーマ: " + picked.map(p=>p.card.keyword).join(" × ") + " ― " + band.name + "の時期";
  const combo = "過去の「" + picked[0].card.name + "（" + picked[0].card.keyword + "）」が背景にあり、現在の「" + picked[1].card.name + "（" + picked[1].card.keyword + "）」へ流れています。" +
    (reversedCards.length ? "逆位置が " + reversedCards.length + " 枚出ており、" + reversedCards.map(p=>p.card.name).join("・") + " のテーマには詰まりや見直しが含まれます。そこを先にほどくことが近道です。" : "逆位置はなく、流れは素直です。迷うより順番に実行することが合っています。") +
    "次の一歩の「" + picked[2].card.name + "（" + picked[2].card.keyword + "）」が、この流れの出口を示しています。";
  const cat = DEEP[input.category];
  const deepText = cat.deep.replace("{present}", picked[1].card.name).replace("{keyword}", picked[1].card.keyword);
  const sections = [
    {title:"全体の流れ（運勢帯: " + band.name + " / " + reading.score + "点）", text: band.text},
    {title:"カードの組み合わせ", text: combo},
    {title: reading.category.label + "の深掘り", text: deepText}
  ];
  const avoid = [
    reading.category.caution,
    reversedCards.length ? "逆位置の「" + reversedCards[0].card.name + "」が示す詰まりを、勢いで押し切ろうとしないこと。" : "好調な流れの中でも、基本の確認（日時・金額・約束）を省かないこと。",
    band.name === "立て直し" ? "土台が整う前に、新しい約束や大きな支出を増やさないこと。" : "一度に全部を変えようとせず、効果があった行動だけを残すこと。"
  ];
  return {theme, sections, weekPlan: cat.steps.slice(), avoid};
}

/* 有料ゲート（深掘り鑑定）: Stripe Payment Link で購入し、完了画面に表示される
   解除コードを入力すると端末に保存されて開く方式。サーバー検証は行わない簡易方式です。 */
const SITE_URL = "https://hoshimichi-tarot.netlify.app/";
function buildShareText(reading){
  return reading.category.label + "の運勢は" + reading.score + "点でした。今日の一歩は「" + reading.category.action + "」 #ホシミチタロット";
}
const BUY_URL = "https://buy.stripe.com/bJeeVf6440t56ob95n6oo00";
const UNLOCK_CODE = "HOSHI300";
const UNLOCK_KEY = "hoshimichi_unlocked";
function validateUnlockCode(code){
  return typeof code === "string" && code.trim().toUpperCase() === UNLOCK_CODE;
}
function isUnlocked(storage){
  try { return storage.getItem(UNLOCK_KEY) === "1"; } catch(e) { return false; }
}
function markUnlocked(storage){
  try { storage.setItem(UNLOCK_KEY, "1"); } catch(e) {}
}
function applyDeepGate(){
  const unlocked = isUnlocked(localStorage);
  document.getElementById("deep-lock").classList.toggle("hidden", unlocked);
  document.getElementById("deep-content").classList.toggle("hidden", !unlocked);
}

const LUCKY_COLORS = ["ゴールド","ラベンダー","ミントグリーン","コーラルピンク","スカイブルー","クリームホワイト","ボルドー","ターコイズ"];
const POSITIONS = ["過去・背景","現在・状況","次の一歩"];

function hashSeed(str){
let h = 2166136261 >>> 0;
for (let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619);}
return h >>> 0;
}
function mulberry32(seed){
let a = seed >>> 0;
return function(){
a |= 0; a = (a + 0x6D2B79F5) | 0;
let t = Math.imul(a ^ (a >>> 15), 1 | a);
t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
}
function todayStr(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}

let drawCount = 0;
let lastResultText = "";
let lastDeep = null;

function computeReading(input){
const date = todayStr(new Date());
// 運勢スコア: 生年月日(なければ名前) + 日付で決定的に算出
const scoreSeed = hashSeed((input.birthdate || input.name || "guest") + "|" + date);
const scoreRand = mulberry32(scoreSeed);
const score = 55 + Math.floor(scoreRand() * 44); // 55-98
// タロット: 入力 + 日付 + 再実行回数で抽選
const drawSeed = hashSeed([input.name, input.birthdate, input.category, input.question, date, drawCount].join("|"));
const rand = mulberry32(drawSeed);
const pool = MAJOR_ARCANA.map((c,i)=>i);
const picked = [];
for (let k=0;k<3;k++){
const idx = Math.floor(rand() * pool.length);
const cardIndex = pool.splice(idx,1)[0];
picked.push({card: MAJOR_ARCANA[cardIndex], reversed: rand() < 0.25});
}
const lucky = LUCKY_COLORS[Math.floor(mulberry32(hashSeed(date+"|color|"+(input.birthdate||input.name||"guest")))() * LUCKY_COLORS.length)];
return {date, score, picked, lucky, category: CATEGORIES[input.category]};
}

function render(reading, input){
document.getElementById("result").classList.remove("hidden");
document.getElementById("result-meta").textContent =
(input.name? input.name + " さん / ": "") + reading.category.label + " / " + reading.date + (drawCount>0? " / 引き直し "+drawCount+"回目": "");
document.getElementById("score").textContent = reading.score;
const stars = Math.round(reading.score/20);
document.getElementById("stars").textContent = "★★★★★".slice(0,stars) + "☆☆☆☆☆".slice(0,5-stars);
const wrap = document.getElementById("cards");
wrap.innerHTML = "";
reading.picked.forEach((p,i)=>{
const div = document.createElement("article");
div.className = "tarot";
div.innerHTML = "";
const pos = document.createElement("span"); pos.className="pos"; pos.textContent = POSITIONS[i];
const sym = document.createElement("span"); sym.className = "symbol" + (p.reversed? " reversed": ""); sym.textContent = p.card.symbol;
const h = document.createElement("h4"); h.textContent = p.card.name + (p.reversed? "（逆位置）": "（正位置）");
const kw = document.createElement("p"); kw.textContent = "キーワード: " + p.card.keyword;
const tx = document.createElement("p"); tx.textContent = p.reversed? p.card.rev: p.card.up;
div.append(pos, sym, h, kw, tx);
wrap.appendChild(div);
});
document.getElementById("action").textContent = reading.category.action + " 焦点は「" + reading.category.focus + "」です。";
document.getElementById("lucky").textContent = reading.lucky;
document.getElementById("caution").textContent = reading.category.caution;
const deep = computeDeepReading(reading, input);
lastDeep = deep;
document.getElementById("deep-theme").textContent = deep.theme;
const dsec = document.getElementById("deep-sections"); dsec.innerHTML = "";
deep.sections.forEach(s=>{
const h=document.createElement("h4"); h.textContent=s.title;
const p=document.createElement("p"); p.textContent=s.text;
dsec.append(h, p);
});
const dplan = document.getElementById("deep-plan"); dplan.innerHTML = "";
deep.weekPlan.forEach(step=>{ const li=document.createElement("li"); li.textContent=step; dplan.appendChild(li); });
const davoid = document.getElementById("deep-avoid"); davoid.innerHTML = "";
deep.avoid.forEach(a=>{ const li=document.createElement("li"); li.textContent=a; davoid.appendChild(li); });
document.getElementById("deep").classList.add("hidden");
document.getElementById("deep-btn").textContent = "深掘り鑑定を見る";
applyDeepGate();
document.getElementById("unlock-msg").textContent = "";
lastResultText = [
"" + reading.date + " / " + reading.category.label,
"運勢スコア: " + reading.score + "/100",
...reading.picked.map((p,i)=> POSITIONS[i] + ": " + p.card.name + (p.reversed?"（逆位置）":"（正位置）") + " - " + p.card.keyword),
"今日の一歩: " + reading.category.action,
"ラッキーカラー: " + reading.lucky,
"※エンターテインメントです",
"",
"ホシミチ・タロット " + SITE_URL
].join("\n");
const shareText = buildShareText(reading);
document.getElementById("x-share").href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(shareText) + "&url=" + encodeURIComponent(SITE_URL);
document.getElementById("line-share").href = "https://social-plugins.line.me/lineit/share?url=" + encodeURIComponent(SITE_URL) + "&text=" + encodeURIComponent(shareText);
saveHistory(reading);
document.getElementById("copy-fallback").classList.add("hidden");
document.getElementById("copy-status").textContent = "";
document.getElementById("result").scrollIntoView({behavior:"smooth", block:"start"});
}

function saveHistory(reading){
try{
const key = "hoshimichi-history";
const list = JSON.parse(localStorage.getItem(key) || "[]");
list.unshift({date: reading.date, category: reading.category.label, score: reading.score, cards: reading.picked.map(p=>p.card.name).join(" / ")});
localStorage.setItem(key, JSON.stringify(list.slice(0,5)));
renderHistory();
}catch(e){ /* localStorageが使えない環境では履歴を諦める */}
}
function renderHistory(){
const ul = document.getElementById("history");
let list = [];
try{ list = JSON.parse(localStorage.getItem("hoshimichi-history") || "[]");}catch(e){}
ul.innerHTML = "";
if (!list.length){ ul.innerHTML = '<li class="meta">まだ履歴はありません</li>'; return;}
list.forEach(item=>{
const li = document.createElement("li");
li.textContent = item.date + " / " + item.category + " / " + item.score + "点 / " + item.cards;
ul.appendChild(li);
});
}

function readInput(){
return {
name: document.getElementById("name").value.trim(),
birthdate: document.getElementById("birthdate").value,
category: document.getElementById("category").value,
question: document.getElementById("question").value.trim()
};
}

document.getElementById("fortune-form").addEventListener("submit", function(ev){
ev.preventDefault();
render(computeReading(readInput()), readInput());
});
document.getElementById("again-btn").addEventListener("click", function(){
drawCount += 1;
render(computeReading(readInput()), readInput());
});
document.getElementById("reset-btn").addEventListener("click", function(){
document.getElementById("result").classList.add("hidden");
document.getElementById("fortune-form").scrollIntoView({behavior:"smooth"});
});
/* 結果コピー: Clipboard API → execCommand代替 → 手動コピーの3段階フォールバック。
   env を注入できる形にしてあり、tests/copy_test.js で各ケースを検証します。 */
async function attemptCopy(text, env){
  if (env.clipboard && typeof env.clipboard.writeText === "function"){
    try{
      await env.clipboard.writeText(text);
      return {ok:true, method:"clipboard"};
    }catch(e){ /* 権限エラー（NotAllowedError等）はフォールバックへ進む */ }
  }
  let legacyOk = false;
  try{ legacyOk = !!env.showFallbackAndTryCopy(text); }catch(e){ legacyOk = false; }
  if (legacyOk) return {ok:true, method:"execCommand"};
  return {ok:false, method:"manual"};
}

function showFallbackAndTryCopy(text){
  const box = document.getElementById("copy-fallback");
  const area = document.getElementById("copy-text");
  box.classList.remove("hidden");
  area.value = text;
  area.focus();
  area.select();
  try{ area.setSelectionRange(0, area.value.length); }catch(e){}
  try{ return document.execCommand("copy"); }catch(e){ return false; }
}

document.getElementById("buy-link").href = BUY_URL;
document.getElementById("deep-btn").addEventListener("click", function(){
const deep = document.getElementById("deep");
const btn = document.getElementById("deep-btn");
const willShow = deep.classList.contains("hidden");
deep.classList.toggle("hidden", !willShow);
btn.textContent = willShow? "深掘り鑑定を閉じる": "深掘り鑑定を見る";
if (willShow) applyDeepGate();
});
document.getElementById("unlock-btn").addEventListener("click", function(){
const code = document.getElementById("unlock-code").value;
const msg = document.getElementById("unlock-msg");
if (validateUnlockCode(code)) {
markUnlocked(localStorage);
applyDeepGate();
msg.textContent = "解除しました。深掘り鑑定を表示しています。";
} else {
msg.textContent = "コードが違います。購入完了画面に表示されたコードをご確認ください。";
}
});
document.getElementById("copy-btn").addEventListener("click", async function(){
  const status = document.getElementById("copy-status");
  const result = await attemptCopy(lastResultText, {
    clipboard: (typeof navigator !== "undefined" ? navigator.clipboard : undefined),
    showFallbackAndTryCopy: showFallbackAndTryCopy
  });
  if (result.ok && result.method === "clipboard"){
    document.getElementById("copy-fallback").classList.add("hidden");
    status.textContent = "結果をコピーしました。SNSやメモに貼り付けできます。";
  }else if (result.ok){
    status.textContent = "結果をコピーしました（代替方式）。SNSやメモに貼り付けできます。";
  }else{
    status.textContent = "自動コピーできませんでした。下に結果テキストを表示して選択しました。そのまま長押し、または Ctrl+C / Cmd+C でコピーしてください。";
  }
});
document.getElementById("clear-history").addEventListener("click", function(){
try{ localStorage.removeItem("hoshimichi-history");}catch(e){}
renderHistory();
});
renderHistory();

// テスト/検証用に公開（画面には表示されません）
window.__HOSHIMICHI__ = { arcanaCount: MAJOR_ARCANA.length, categories: Object.keys(CATEGORIES), computeReading, computeDeepReading, scoreBand, attemptCopy, validateUnlockCode, isUnlocked, markUnlocked, BUY_URL, buildShareText, SITE_URL };
