"use strict";

const CATEGORIES_PER_TEAM = 3;
const POINTS_ORDER = [200, 200, 400, 400, 600, 600];

const screens = {
  setup: document.querySelector("#setupScreen"),
  pick: document.querySelector("#pickScreen"),
  board: document.querySelector("#boardScreen"),
  question: document.querySelector("#questionScreen"),
  result: document.querySelector("#resultScreen")
};

let teams = [];
let pickingTeamIndex = 0;
let selectedCategoryIds = [];
let boardCategories = [];
let usedCells = new Set();
let currentTeamIndex = 0;
let activeCell = null;
let judgeWinner = undefined; // 0 أو 1 للفريق الفائز بالنقاط، وnull إذا لم يفز أحد

function showScreen(name) {
  Object.entries(screens).forEach(([key, element]) => {
    element.hidden = key !== name;
  });
}

function categoryVisual(category, className) {
  if (!category.img) return `<span aria-hidden="true">${category.icon}</span>`;
  return `<img class="${className}" src="${category.img}" alt="" loading="lazy" onerror="this.outerHTML='<span aria-hidden=&quot;true&quot;>${category.icon}</span>'">`;
}

function categoryById(id) {
  return CATEGORIES.find((category) => category.id === id);
}

function difficultyFor(points) {
  if (points === 200) return "سهل";
  if (points === 400) return "متوسط";
  return "صعب";
}

function startPicking() {
  const team1 = document.querySelector("#team1Input").value.trim() || "الفريق الأول";
  const team2 = document.querySelector("#team2Input").value.trim() || "الفريق الثاني";
  teams = [
    { name: team1, score: 0, categoryIds: [] },
    { name: team2, score: 0, categoryIds: [] }
  ];
  pickingTeamIndex = 0;
  selectedCategoryIds = [];
  boardCategories = [];
  usedCells = new Set();
  currentTeamIndex = 0;
  renderPickScreen();
  showScreen("pick");
}

function renderPickScreen() {
  const team = teams[pickingTeamIndex];
  const takenIds = teams.flatMap((item) => item.categoryIds);
  document.querySelector("#pickTitle").textContent = `${team.name}، اختر 3 فئات`;
  document.querySelector("#pickHint").textContent = pickingTeamIndex === 0
    ? "هذي فئات فريقك الثلاث. بعدك الفريق الثاني بيختار ثلاث فئات ثانية."
    : "اختر ثلاث فئات غير اللي اختارها الفريق الأول، وبعدها تبدأ اللعبة.";
  document.querySelector("#pickCount").textContent = `اخترت ${selectedCategoryIds.length} من ${CATEGORIES_PER_TEAM}`;
  document.querySelector("#confirmPickBtn").disabled = selectedCategoryIds.length !== CATEGORIES_PER_TEAM;

  const container = document.querySelector("#categoryChoices");
  container.replaceChildren();

  CATEGORIES.forEach((category) => {
    const button = document.createElement("button");
    const isTaken = takenIds.includes(category.id);
    const isSelected = selectedCategoryIds.includes(category.id);
    button.type = "button";
    button.className = `category-choice${isSelected ? " selected" : ""}${isTaken ? " taken" : ""}`;
    button.disabled = isTaken;
    button.innerHTML = `${categoryVisual(category, "category-img")}<span class="category-name">${category.name}</span>`;
    button.setAttribute("aria-pressed", String(isSelected));
    button.addEventListener("click", () => toggleCategory(category.id));
    container.append(button);
  });
}

function toggleCategory(id) {
  if (selectedCategoryIds.includes(id)) {
    selectedCategoryIds = selectedCategoryIds.filter((item) => item !== id);
  } else if (selectedCategoryIds.length < CATEGORIES_PER_TEAM) {
    selectedCategoryIds.push(id);
  }
  renderPickScreen();
}

// بنك الأسئلة أكبر من أسئلة اللعبة الوحدة: نختار عشوائيًا سؤالين من كل مستوى
// في كل لعبة، فتتغير الأسئلة من مرة لمرة.
function pickQuestions(category) {
  const picked = [];
  for (const points of [200, 400, 600]) {
    const pool = category.questions.filter((q) => q.points === points);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    picked.push(...shuffled.slice(0, 2));
  }
  return picked.sort((a, b) => a.points - b.points);
}

function confirmPick() {
  teams[pickingTeamIndex].categoryIds = [...selectedCategoryIds];
  selectedCategoryIds = [];

  if (pickingTeamIndex === 0) {
    pickingTeamIndex = 1;
    renderPickScreen();
    return;
  }

  boardCategories = teams.flatMap((team, ownerIndex) =>
    team.categoryIds.map((id) => { const cat = categoryById(id); return { ...cat, questions: pickQuestions(cat), ownerIndex }; })
  );
  renderBoard();
  showScreen("board");
}

function renderBoard() {
  document.querySelector("#team1Name").textContent = teams[0].name;
  document.querySelector("#team2Name").textContent = teams[1].name;
  document.querySelector("#team1Score").textContent = teams[0].score;
  document.querySelector("#team2Score").textContent = teams[1].score;
  document.querySelector("#turnText").textContent = `الدور على ${teams[currentTeamIndex].name}`;
  const remaining = boardCategories.length * POINTS_ORDER.length - usedCells.size;
  document.querySelector("#remainingText").textContent = `باقي ${remaining} سؤال`;

  const board = document.querySelector("#board");
  board.replaceChildren();

  boardCategories.forEach((category) => {
    const header = document.createElement("div");
    header.className = `board-header owner-${category.ownerIndex === 0 ? "one" : "two"}`;
    header.innerHTML = `${categoryVisual(category, "board-img")}<span>${category.name}</span><small>فئة ${teams[category.ownerIndex].name}</small>`;
    board.append(header);
  });

  POINTS_ORDER.forEach((points, rowIndex) => {
    boardCategories.forEach((category, categoryIndex) => {
      const cellId = `${categoryIndex}-${rowIndex}`;
      const button = document.createElement("button");
      button.type = "button";
      button.className = `cell${usedCells.has(cellId) ? " used" : ""}`;
      button.textContent = usedCells.has(cellId) ? "✓" : points;
      button.disabled = usedCells.has(cellId);
      button.setAttribute("aria-label", `${category.name}، سؤال ${difficultyFor(points)} بـ${points} نقطة`);
      button.addEventListener("click", () => openQuestion(categoryIndex, rowIndex));
      board.append(button);
    });
  });
}

function openQuestion(categoryIndex, rowIndex) {
  const category = boardCategories[categoryIndex];
  const item = category.questions[rowIndex];
  activeCell = { categoryIndex, rowIndex, item };
  document.querySelector("#questionMeta").textContent =
    `${category.icon} ${category.name} • ${item.points} نقطة • ${difficultyFor(item.points)} • يختار ويجاوب أولًا: ${teams[currentTeamIndex].name}، وبعده ${teams[1 - currentTeamIndex].name}`;
  document.querySelector("#questionText").textContent = item.question;
  document.querySelector("#answerText").textContent = item.answer;
  const jerseyWrap = document.querySelector("#jerseyWrap");
  if (item.jersey) {
    const j = item.jersey;
    const stripes = j.stripes ? [70,130,190,250].map((x) =>
      `<rect x="${x}" y="40" width="34" height="330" fill="${j.stripes}"/>`).join("") : "";
    jerseyWrap.innerHTML = `<svg viewBox="0 0 360 390" role="img" aria-label="قميص ${j.name} رقم ${j.number}">
      <defs><clipPath id="jerseyClip"><path d="M118 38 L64 58 L28 150 L86 176 L86 356 Q86 372 102 372 L258 372 Q274 372 274 356 L274 176 L332 150 L296 58 L242 38 Q226 66 180 66 Q134 66 118 38 Z"/></clipPath></defs>
      <path d="M118 38 L64 58 L28 150 L86 176 L86 356 Q86 372 102 372 L258 372 Q274 372 274 356 L274 176 L332 150 L296 58 L242 38 Q226 66 180 66 Q134 66 118 38 Z" fill="${j.base}"/>
      <g clip-path="url(#jerseyClip)">${stripes}
        <rect x="86" y="330" width="188" height="42" fill="rgba(0,0,0,.08)"/></g>
      <path d="M118 38 Q134 66 180 66 Q226 66 242 38 L228 30 Q214 52 180 52 Q146 52 132 30 Z" fill="${j.trim}"/>
      <path d="M28 150 L86 176 L92 152 L40 128 Z" fill="${j.trim}"/>
      <path d="M332 150 L274 176 L268 152 L320 128 Z" fill="${j.trim}"/>
      <text x="180" y="128" text-anchor="middle" font-family="Arial, sans-serif" font-size="${j.name.length > 8 ? 27 : 34}" font-weight="800" letter-spacing="3" fill="${j.text}">${j.name}</text>
      <text x="180" y="300" text-anchor="middle" font-family="Arial, sans-serif" font-size="${j.number.length > 2 ? 118 : 150}" font-weight="900" fill="${j.text}">${j.number}</text>
    </svg>`;
    jerseyWrap.hidden = false;
  } else {
    jerseyWrap.hidden = true;
    jerseyWrap.innerHTML = "";
  }
  const playerImg = document.querySelector("#answerPlayerImg");
  const playerName = document.querySelector("#answerPlayerName");
  if (item.jersey) {
    playerImg.hidden = true;
    playerName.textContent = item.playerName || "";
    playerName.hidden = !item.playerName;
    document.querySelector("#shirtNumberBadge").hidden = true;
  } else if (item.playerImg) {
    playerImg.src = item.playerImg;
    playerImg.alt = item.playerName || "";
    playerImg.hidden = false;
    playerName.textContent = item.playerName || "";
    playerName.hidden = !item.playerName;
    const badge = document.querySelector("#shirtNumberBadge");
    badge.textContent = item.shirtNumber || "";
    badge.hidden = !item.shirtNumber;
  } else {
    playerImg.removeAttribute("src");
    playerImg.hidden = true;
    playerName.hidden = true;
    document.querySelector("#shirtNumberBadge").hidden = true;
  }
  const videoWrap = document.querySelector("#videoWrap");
  const videoFrame = document.querySelector("#videoFrame");
  videoWrap.classList.remove("revealed");
  const careerPanel = document.querySelector("#careerPanel");
  if (item.career) {
    document.querySelector("#careerTable").innerHTML = item.career.map((row) =>
      `<div class="career-row"><span class="career-season">${row.season}</span><span class="career-club">${row.from}</span><span class="career-arrow">⬅</span><span class="career-club">${row.to}</span><span class="career-fee">${row.fee}</span></div>`).join("");
    careerPanel.hidden = false;
  } else {
    careerPanel.hidden = true;
  }
  const logoPanel = document.querySelector("#logoPanel");
  if (item.logoImg) {
    document.querySelector("#logoImg").src = item.logoImg;
    logoPanel.hidden = false;
  } else {
    logoPanel.hidden = true;
  }
  const lineupPanel = document.querySelector("#lineupPanel");
  if (item.lineup) {
    document.querySelector("#lineupTitle").textContent = item.lineupTitle || "التشكيلة";
    const grid = document.querySelector("#lineupGrid");
    grid.className = "lineup-pitch";
    grid.innerHTML = item.lineup.map((name, i) => {
      const pos = (item.lineupPositions && item.lineupPositions[i]) || [50, 50];
      const style = `left:${pos[0]}%;top:${pos[1]}%`;
      if (name === "؟؟؟") {
        return `<div class="pitch-player hidden-player" data-hidden-player style="${style}"><div class="pitch-photo">؟</div><div class="pitch-name">؟؟؟</div></div>`;
      }
      const img = item.lineupImgs && item.lineupImgs[name];
      const photo = img ? `<img class="pitch-photo" src="${img}" alt="">` : '<div class="pitch-photo">⚽</div>';
      return `<div class="pitch-player" style="${style}">${photo}<div class="pitch-name">${name}</div></div>`;
    }).join("");
    lineupPanel.hidden = false;
  } else {
    lineupPanel.hidden = true;
  }
  if (item.video) {
    videoFrame.src = `https://www.youtube-nocookie.com/embed/${item.video}?rel=0`;
    videoWrap.hidden = false;
  } else {
    videoFrame.removeAttribute("src");
    videoWrap.hidden = true;
  }
  judgeWinner = undefined;
  document.querySelector("#answerBox").hidden = true;
  document.querySelector("#judgeActions").hidden = true;
  document.querySelector("#answerHint").hidden = false;
  document.querySelector("#showAnswerBtn").hidden = false;
  document.querySelector("#team1WinsBtn").textContent = `${teams[0].name} جاوب صح ✅`;
  document.querySelector("#team2WinsBtn").textContent = `${teams[1].name} جاوب صح ✅`;
  renderJudgeWinner();
  showScreen("question");
  if (category.id === "buzzer") setupBuzzerQuestion(item);
  else teardownBuzzer();
  if (category.id === "auction") setupAuctionQuestion(item);
  else teardownAuction();
}

function renderJudgeWinner() {
  const buttons = [
    [document.querySelector("#team1WinsBtn"), 0],
    [document.querySelector("#team2WinsBtn"), 1],
    [document.querySelector("#noWinnerBtn"), null]
  ];
  buttons.forEach(([button, value]) => {
    button.classList.toggle("selected", judgeWinner === value);
    button.setAttribute("aria-pressed", String(judgeWinner === value));
  });
  document.querySelector("#confirmJudgeBtn").disabled = judgeWinner === undefined;
}

function markWinner(teamIndex) {
  judgeWinner = teamIndex;
  renderJudgeWinner();
}

function judgeAnswer() {
  if (!activeCell || judgeWinner === undefined) return;
  teardownBuzzer();
  document.querySelector("#videoFrame").removeAttribute("src");
  document.querySelector("#videoWrap").hidden = true;
  if (judgeWinner !== null) teams[judgeWinner].score += activeCell.item.points;
  usedCells.add(`${activeCell.categoryIndex}-${activeCell.rowIndex}`);
  activeCell = null;
  currentTeamIndex = currentTeamIndex === 0 ? 1 : 0;

  if (usedCells.size === boardCategories.length * POINTS_ORDER.length) {
    showResult();
  } else {
    renderBoard();
    showScreen("board");
  }
}

function showResult() {
  const [first, second] = teams;
  const title = first.score === second.score
    ? "تعادل!"
    : `الفائز ${first.score > second.score ? first.name : second.name}! 🏆`;
  document.querySelector("#resultTitle").textContent = title;
  document.querySelector("#resultText").textContent = first.score === second.score
    ? "الفريقان جمعا نفس عدد النقاط."
    : "انتهت اللعبة، والفريق صاحب النقاط الأكثر هو الفائز.";
  document.querySelector("#finalTeam1Name").textContent = first.name;
  document.querySelector("#finalTeam2Name").textContent = second.name;
  document.querySelector("#finalTeam1Score").textContent = first.score;
  document.querySelector("#finalTeam2Score").textContent = second.score;
  showScreen("result");
}

document.querySelector("#toPickBtn").addEventListener("click", startPicking);
document.querySelector("#confirmPickBtn").addEventListener("click", confirmPick);
document.querySelector("#showAnswerBtn").addEventListener("click", () => {
  document.querySelector("#videoWrap").classList.add("revealed");
  const hiddenPlayer = document.querySelector("[data-hidden-player]");
  if (hiddenPlayer && activeCell && activeCell.item.playerName) {
    const photo = activeCell.item.playerImg
      ? `<img class="pitch-photo" src="${activeCell.item.playerImg}" alt="">`
      : '<div class="pitch-photo">⚽</div>';
    hiddenPlayer.innerHTML = `${photo}<div class="pitch-name">${activeCell.item.playerName}</div>`;
    hiddenPlayer.classList.remove("hidden-player");
    hiddenPlayer.classList.add("revealed-player");
  }
  document.querySelector("#answerBox").hidden = false;
  document.querySelector("#judgeActions").hidden = false;
  document.querySelector("#answerHint").hidden = true;
  document.querySelector("#showAnswerBtn").hidden = true;
});
document.querySelector("#team1WinsBtn").addEventListener("click", () => markWinner(0));
document.querySelector("#team2WinsBtn").addEventListener("click", () => markWinner(1));
document.querySelector("#noWinnerBtn").addEventListener("click", () => markWinner(null));
document.querySelector("#confirmJudgeBtn").addEventListener("click", judgeAnswer);
document.querySelector("#finishBtn").addEventListener("click", showResult);
document.querySelector("#restartBtn").addEventListener("click", () => showScreen("setup"));


// ---------- فئة المزاد: فريق واحد يزايد ويعدّد في 30 ثانية ----------
let auction = null;

function renderAuction() {
  if (!auction) return;
  document.querySelector("#auctionTeam1Btn").textContent = teams[0].name;
  document.querySelector("#auctionTeam2Btn").textContent = teams[1].name;
  document.querySelector("#auctionBidLabel").textContent = `المزايدة: ${auction.bid} إجابة`;
  const timer = document.querySelector("#auctionTimer");
  timer.textContent = Math.ceil(auction.timeLeft);
  timer.classList.toggle("low", auction.phase === "running" && auction.timeLeft <= 5);
  document.querySelector("#auctionStatus").textContent =
    auction.phase === "bidding" ? `🔨 ${teams[auction.team].name} زايد على ${auction.bid} إجابة في 30 ثانية`
    : auction.phase === "running" ? `🔨 ${teams[auction.team].name} يعدّد الحين…`
    : auction.resultText;
  document.querySelector("#auctionProgress").textContent =
    auction.phase === "bidding" ? "الفريقان يزايدون بالكلام، والحكم يثبّت الفريق والرقم الأعلى وبعدها يبدأ."
    : `ذكر: ${auction.count} من ${auction.bid}`;
}

function setupAuctionQuestion(item) {
  teardownAuction();
  auction = { team: currentTeamIndex, bid: 5, count: 0, timeLeft: 30, phase: "bidding", timer: null, resultText: "" };
  document.querySelector("#auctionPanel").hidden = false;
  document.querySelector("#normalActions").hidden = true;
  document.querySelector("#answerHint").hidden = true;
  document.querySelector("#auctionStartBtn").hidden = false;
  document.querySelector("#auctionCorrectBtn").hidden = true;
  document.querySelector("#auctionFinishBtn").hidden = true;
  renderAuction();
}

function teardownAuction() {
  if (auction && auction.timer) clearInterval(auction.timer);
  auction = null;
  const panel = document.querySelector("#auctionPanel");
  if (panel) panel.hidden = true;
}

function finishAuction() {
  if (!auction || auction.phase === "done") return;
  if (auction.timer) { clearInterval(auction.timer); auction.timer = null; }
  const success = auction.count >= auction.bid;
  const winner = success ? auction.team : 1 - auction.team;
  auction.phase = "done";
  auction.resultText = success
    ? `🎉 ${teams[auction.team].name} وصل لـ${auction.bid} إجابة، ياخذ النقاط!`
    : `⏰ خلص الوقت، ${teams[auction.team].name} ذكر ${auction.count} من ${auction.bid}، النقاط تروح لـ${teams[winner].name}.`;
  document.querySelector("#auctionCorrectBtn").hidden = true;
  document.querySelector("#auctionFinishBtn").hidden = true;
  document.querySelector("#answerBox").hidden = false;
  document.querySelector("#normalActions").hidden = false;
  document.querySelector("#showAnswerBtn").hidden = true;
  document.querySelector("#judgeActions").hidden = false;
  judgeWinner = winner;
  renderJudgeWinner();
  renderAuction();
}

document.querySelector("#auctionTeam1Btn").addEventListener("click", () => { if (auction && auction.phase === "bidding") { auction.team = 0; renderAuction(); } });
document.querySelector("#auctionTeam2Btn").addEventListener("click", () => { if (auction && auction.phase === "bidding") { auction.team = 1; renderAuction(); } });
document.querySelector("#auctionBidMinusBtn").addEventListener("click", () => { if (auction && auction.phase === "bidding") { auction.bid = Math.max(1, auction.bid - 1); renderAuction(); } });
document.querySelector("#auctionBidPlusBtn").addEventListener("click", () => { if (auction && auction.phase === "bidding") { auction.bid += 1; renderAuction(); } });
document.querySelector("#auctionStartBtn").addEventListener("click", () => {
  if (!auction || auction.phase !== "bidding") return;
  auction.phase = "running";
  auction.timeLeft = 30;
  document.querySelector("#auctionStartBtn").hidden = true;
  document.querySelector("#auctionCorrectBtn").hidden = false;
  document.querySelector("#auctionFinishBtn").hidden = false;
  renderAuction();
  auction.timer = setInterval(() => {
    auction.timeLeft = Math.max(0, auction.timeLeft - 0.1);
    renderAuction();
    if (auction.timeLeft <= 0) finishAuction();
  }, 100);
});
document.querySelector("#auctionCorrectBtn").addEventListener("click", () => {
  if (!auction || auction.phase !== "running") return;
  auction.count += 1;
  renderAuction();
  if (auction.count >= auction.bid) finishAuction();
});
document.querySelector("#auctionFinishBtn").addEventListener("click", finishAuction);

// ---------- الاتصال بين الشاشة والتلفونات ----------
// نرسل نفس الرسالة عبر أكثر من قناة، وأول قناة توصل تكفي، والباقي يتجاهل كمكرر.
function multiChannel(topic, onData) {
  const senderId = Math.random().toString(36).slice(2, 10);
  const seen = new Set();
  const senders = [];
  function receive(raw) {
    try {
      const data = typeof raw === "string" ? JSON.parse(raw) : raw;
      if (!data || data._sender === senderId) return;
      if (data._mid) {
        if (seen.has(data._mid)) return;
        seen.add(data._mid);
        if (seen.size > 300) seen.clear();
      }
      onData(data);
    } catch {}
  }
  // قناة 1: ntfy عبر HTTPS
  let source = null;
  try {
    source = new EventSource(`https://ntfy.sh/${topic}/sse`);
    source.onmessage = (event) => {
      try {
        const envelope = JSON.parse(event.data);
        if (envelope.message) receive(envelope.message);
      } catch {}
    };
    senders.push((body) => {
      fetch(`https://ntfy.sh/${topic}`, { method: "POST", body, keepalive: true }).catch(() => {});
    });
  } catch {}
  // قناة 2 و3: خوادم رسائل فورية عامة
  if (typeof mqtt !== "undefined") {
    ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"].forEach((url) => {
      try {
        const client = mqtt.connect(url, { connectTimeout: 8000, reconnectPeriod: 4000 });
        client.on("connect", () => client.subscribe(topic));
        client.on("message", (t, payload) => receive(payload.toString()));
        senders.push((body) => { try { if (client.connected) client.publish(topic, body); } catch {} });
      } catch {}
    });
  }
  function send(msg) {
    const body = JSON.stringify({ ...msg, _sender: senderId, _mid: Math.random().toString(36).slice(2, 12) });
    senders.forEach((fn) => { try { fn(body); } catch {} });
  }
  return {
    send,
    broadcast: send,
    destroy() { try { source && source.close(); } catch {} }
  };
}

function peerHost(id, onData) { return multiChannel(id, onData); }

function peerClient(hostId, onData, onOpen) {
  const channel = multiChannel(hostId, onData);
  setTimeout(() => { if (onOpen) onOpen(); }, 800);
  return channel;
}

// ---------- فئة الجرس: باركود + جرس على تلفونات الكابتنين ----------
let buzzer = null;

function publishBuzzerState() {
  if (!buzzer || !buzzer.host) return;
  buzzer.host.broadcast({
    type: "state", phase: buzzer.phase, lockedTeam: buzzer.lockedTeam,
    buzzedTeam: buzzer.buzzedTeam, unlockTeam: buzzer.unlockTeam, unlockNonce: buzzer.unlockNonce
  });
}

function setBuzzerStatus(text) {
  document.querySelector("#buzzerStatus").textContent = text;
}

function setupBuzzerQuestion(item) {
  // نفس غرفة الجرس ونفس الباركود طول اللعبة: الكابتنان يصورانه مرة وحدة بس.
  const previous = buzzer;
  if (previous && previous.timer) clearInterval(previous.timer);
  const room = previous ? previous.room : Math.random().toString(36).slice(2, 8).toUpperCase();
  const words = item.question.replace(/^جرس:\s*/, "").split(/\s+/).filter(Boolean);
  buzzer = {
    room, words, shown: 0, phase: "waiting",
    lockedTeam: null, buzzedTeam: null,
    joined: previous ? previous.joined : new Set(),
    unlockTeam: previous ? previous.unlockTeam : null,
    unlockNonce: previous ? previous.unlockNonce : 0, buzzLog: [],
    timer: null, host: previous ? previous.host : null
  };
  document.querySelector("#buzzerPanel").hidden = false;
  document.querySelector("#normalActions").hidden = true;
  document.querySelector("#answerHint").hidden = true;
  document.querySelector("#buzzerJoin").hidden = false;
  document.querySelector("#buzzerManual").hidden = true;
  document.querySelector("#buzzerJudge").hidden = true;
  document.querySelector("#buzzerResumeBtn").hidden = true;
  document.querySelector("#buzzerFinishBtn").hidden = true;
  document.querySelector("#buzzerNoWinnerBtn").hidden = true;
  document.querySelector("#questionText").textContent = "🔔 استعدوا… السؤال بيظهر كلمة كلمة بعد ما الحكم يبدأ.";
  document.querySelector("#buzzerRoomCode").textContent = room;
  document.querySelector("#buzzerJoined").textContent = buzzer.joined.size >= 2
    ? "الكابتنان داخلين من قبل ✅ الحكم يقدر يبدأ."
    : "بانتظار دخول الكابتنين…";
  setBuzzerStatus("");
  document.querySelector("#buzzerOrder").textContent = "";
  const buzzerUrl = `${location.origin}${location.pathname}?buzzer=${room}` +
    `&t1=${encodeURIComponent(teams[0].name)}&t2=${encodeURIComponent(teams[1].name)}&v=20270101-39`;
  document.querySelector("#buzzerQr").src =
    `https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=8&data=${encodeURIComponent(buzzerUrl)}`;
  document.querySelector("#unlockTeam1Btn").textContent = `🔓 ${teams[0].name}`;
  document.querySelector("#unlockTeam2Btn").textContent = `🔓 ${teams[1].name}`;
  document.querySelector("#manualBuzz1Btn").textContent = `🔔 ${teams[0].name}`;
  document.querySelector("#manualBuzz2Btn").textContent = `🔔 ${teams[1].name}`;

  if (false) {
    document.querySelector("#buzzerJoined").textContent = "تعذر تحميل خدمة الجرس، استخدموا الجرس اليدوي تحت.";
    return;
  }
  if (!buzzer.host) buzzer.host = peerHost(`alabi-buzz-${room}`, (data) => {
    if (!buzzer || !data) return;
    if (data.type === "join" && (data.team === 0 || data.team === 1)) {
      buzzer.joined.add(data.team);
      const names = [...buzzer.joined].map((i) => teams[i].name).join(" و");
      document.querySelector("#buzzerJoined").textContent =
        buzzer.joined.size >= 2 ? `دخل الكابتنان: ${names} ✅ الحكم يقدر يبدأ.` : `دخل: ${names}… بانتظار الكابتن الثاني.`;
      publishBuzzerState();
    }
    if (data.type === "buzz") handleBuzz(data.team);
  });
  publishBuzzerState();
}

function teardownBuzzer() {
  if (!buzzer) {
    const panel = document.querySelector("#buzzerPanel");
    if (panel) panel.hidden = true;
    const normal = document.querySelector("#normalActions");
    if (normal) normal.hidden = false;
    return;
  }
  if (buzzer.timer) { clearInterval(buzzer.timer); buzzer.timer = null; }
  // ما نسكر الغرفة: الكابتنان يبقون داخلين للسؤال الجاي بنفس الباركود.
  buzzer.phase = "done";
  publishBuzzerState();
  document.querySelector("#buzzerPanel").hidden = true;
  document.querySelector("#normalActions").hidden = false;
}

function revealNextWord() {
  if (!buzzer) return;
  if (buzzer.shown < buzzer.words.length) buzzer.shown += 1;
  document.querySelector("#questionText").textContent = buzzer.words.slice(0, buzzer.shown).join(" ");
  if (buzzer.shown >= buzzer.words.length) {
    clearInterval(buzzer.timer);
    buzzer.timer = null;
    setBuzzerStatus("اكتمل السؤال! اللي يعرف الإجابة يضغط الجرس 🔔");
    document.querySelector("#buzzerNoWinnerBtn").hidden = false;
  }
}

function startRevealing() {
  if (!buzzer) return;
  buzzer.phase = "revealing";
  buzzer.buzzedTeam = null;
  buzzer.buzzLog = [];
  document.querySelector("#buzzerOrder").textContent = "";
  document.querySelector("#buzzerJoin").hidden = true;
  document.querySelector("#buzzerManual").hidden = false;
  document.querySelector("#buzzerJudge").hidden = true;
  document.querySelector("#buzzerResumeBtn").hidden = true;
  setBuzzerStatus(buzzer.lockedTeam === null
    ? "السؤال يمشي… اللي يعرف يضغط الجرس 🔔"
    : `يكمل السؤال لـ${teams[1 - buzzer.lockedTeam].name} بس 🔔`);
  publishBuzzerState();
  revealNextWord();
  if (buzzer.shown < buzzer.words.length) {
    buzzer.timer = setInterval(revealNextWord, 700);
  }
}

function handleBuzz(team) {
  if (!buzzer) return;
  if (team !== 0 && team !== 1) return;
  if (team === buzzer.lockedTeam) return;
  const now = performance.now();
  if (buzzer.phase === "buzzed") {
    if (team !== buzzer.buzzedTeam && !buzzer.buzzLog.some((entry) => entry.team === team)) {
      buzzer.buzzLog.push({ team, at: now });
      const diffMs = Math.round(now - buzzer.buzzLog[0].at);
      document.querySelector("#buzzerOrder").textContent =
        `🥇 ${teams[buzzer.buzzedTeam].name} ضغط أول، و${teams[team].name} ضغط بعده بـ${diffMs} مللي ثانية.`;
    }
    return;
  }
  if (buzzer.phase !== "revealing") return;
  buzzer.phase = "buzzed";
  buzzer.buzzedTeam = team;
  buzzer.buzzLog = [{ team, at: now }];
  if (buzzer.timer) { clearInterval(buzzer.timer); buzzer.timer = null; }
  setBuzzerStatus(`🔔 ${teams[team].name} ضغط أول! يجاوب الحين.`);
  document.querySelector("#buzzerOrder").textContent = `🥇 ${teams[team].name} ضغط أول.`;
  document.querySelector("#buzzerJudge").hidden = false;
  document.querySelector("#buzzerNoWinnerBtn").hidden = true;
  publishBuzzerState();
  try { navigator.vibrate && navigator.vibrate(200); } catch {}
}

function buzzerJudged(isCorrect) {
  if (!buzzer || buzzer.phase !== "buzzed") return;
  const team = buzzer.buzzedTeam;
  document.querySelector("#buzzerJudge").hidden = true;
  if (isCorrect) {
    judgeWinner = team;
    buzzer.phase = "done";
    setBuzzerStatus(`✅ ${teams[team].name} جاوب صح وياخذ ${activeCell.item.points} نقطة!`);
    document.querySelector("#answerBox").hidden = false;
    document.querySelector("#buzzerFinishBtn").hidden = false;
    publishBuzzerState();
    return;
  }
  if (buzzer.lockedTeam === null) {
    buzzer.lockedTeam = team;
    buzzer.phase = "waiting-resume";
    setBuzzerStatus(`❌ ${teams[team].name} جاوب خطأ، ما ياخذ النقاط. السؤال بيكمل لـ${teams[1 - team].name}.`);
    document.querySelector("#buzzerResumeBtn").hidden = false;
    publishBuzzerState();
    return;
  }
  judgeWinner = null;
  buzzer.phase = "done";
  setBuzzerStatus("❌ الإجابتان خطأ، ولا فريق ياخذ نقاط السؤال.");
  document.querySelector("#answerBox").hidden = false;
  document.querySelector("#buzzerFinishBtn").hidden = false;
  publishBuzzerState();
}

function unlockCaptain(team) {
  if (!buzzer) return;
  buzzer.unlockTeam = team;
  buzzer.unlockNonce = Date.now();
  buzzer.joined.delete(team);
  const names = [...buzzer.joined].map((i) => teams[i].name).join(" و");
  document.querySelector("#buzzerJoined").textContent = buzzer.joined.size
    ? `دخل: ${names}… بانتظار الكابتن الثاني يختار فريقه.`
    : "بانتظار دخول الكابتنين…";
  setBuzzerStatus(`🔓 الحكم فك قفل كابتن ${teams[team].name}، يقدر يختار فريقه من جديد.`);
  publishBuzzerState();
}
document.querySelector("#unlockTeam1Btn").addEventListener("click", () => unlockCaptain(0));
document.querySelector("#unlockTeam2Btn").addEventListener("click", () => unlockCaptain(1));
document.querySelector("#buzzerStartBtn").addEventListener("click", startRevealing);
document.querySelector("#buzzerResumeBtn").addEventListener("click", startRevealing);
document.querySelector("#manualBuzz1Btn").addEventListener("click", () => handleBuzz(0));
document.querySelector("#manualBuzz2Btn").addEventListener("click", () => handleBuzz(1));
document.querySelector("#buzzerCorrectBtn").addEventListener("click", () => buzzerJudged(true));
document.querySelector("#buzzerWrongBtn").addEventListener("click", () => buzzerJudged(false));
document.querySelector("#buzzerFinishBtn").addEventListener("click", judgeAnswer);
document.querySelector("#buzzerNoWinnerBtn").addEventListener("click", () => {
  if (!buzzer) return;
  judgeWinner = null;
  buzzer.phase = "done";
  setBuzzerStatus("انتهى السؤال بدون نقاط.");
  document.querySelector("#answerBox").hidden = false;
  document.querySelector("#buzzerNoWinnerBtn").hidden = true;
  document.querySelector("#buzzerFinishBtn").hidden = false;
  publishBuzzerState();
});

// ---------- صفحة الجرس على تلفون الكابتن ----------
(function initBuzzerPhone() {
  const params = new URLSearchParams(location.search);
  const room = params.get("buzzer");
  if (!room) return;
  const names = [params.get("t1") || "الفريق الأول", params.get("t2") || "الفريق الثاني"];
  Object.values(screens).forEach((el) => { el.hidden = true; });
  document.querySelector("#buzzerPhoneScreen").hidden = false;
  const teamBtns = [document.querySelector("#phoneTeam1Btn"), document.querySelector("#phoneTeam2Btn")];
  const buzzBtn = document.querySelector("#phoneBuzzBtn");
  const status = document.querySelector("#buzzerPhoneStatus");
  teamBtns[0].textContent = names[0];
  teamBtns[1].textContent = names[1];
  let myTeam = null;
  let client = null;
  let state = { phase: "waiting", lockedTeam: null, buzzedTeam: null, unlockTeam: null, unlockNonce: 0 };
  let seenUnlockNonce = null;

  function renderPhone() {
    const canBuzz = myTeam !== null && state.phase === "revealing" && state.lockedTeam !== myTeam;
    buzzBtn.disabled = !canBuzz;
    if (myTeam === null) status.textContent = "اختر فريقك أول 👆";
    else if (state.phase === "waiting" || state.phase === "waiting-resume") status.textContent = "بانتظار الحكم يبدأ السؤال…";
    else if (state.phase === "revealing" && state.lockedTeam === myTeam) status.textContent = "أنت جاوبت خطأ، السؤال الحين للفريق الثاني.";
    else if (state.phase === "revealing") status.textContent = "السؤال يمشي على الشاشة… إذا عرفت الإجابة اضغط الجرس! 🔔";
    else if (state.phase === "buzzed") status.textContent = state.buzzedTeam === myTeam ? "أنت ضغطت الجرس أول! جاوب الحين 🎤" : `${names[state.buzzedTeam]} ضغط الجرس قبلك.`;
    else if (state.phase === "done") status.textContent = "خلص السؤال ✅";
  }

  if (true) {
    client = peerClient(`alabi-buzz-${room}`, (data) => {
      if (!data || data.type !== "state") return;
      state = data;
      if (seenUnlockNonce === null) {
        seenUnlockNonce = state.unlockNonce || 0;
      } else if (state.unlockNonce && state.unlockNonce !== seenUnlockNonce) {
        seenUnlockNonce = state.unlockNonce;
        if (myTeam !== null && state.unlockTeam === myTeam) {
          myTeam = null;
          teamBtns.forEach((b) => { b.disabled = false; b.classList.remove("selected"); });
          document.querySelector("#buzzerPhoneHint").textContent = "الحكم فك قفلك 🔓 اختر فريقك الصح:";
        }
      }
      renderPhone();
    }, () => {
      if (myTeam !== null) client.send({ type: "join", team: myTeam });
    });
  } else {
    status.textContent = "تعذر تحميل خدمة الجرس، حدّث الصفحة.";
  }

  teamBtns.forEach((btn, team) => btn.addEventListener("click", () => {
    if (myTeam !== null) return;
    myTeam = team;
    teamBtns.forEach((b, i) => { b.classList.toggle("selected", i === team); b.disabled = true; });
    document.querySelector("#buzzerPhoneHint").textContent = `أنت كابتن ${names[team]} 🔒 فريقك مقفل، ما تقدر تغيّره إلا إذا الحكم فك القفل.`;
    if (client) client.send({ type: "join", team });
    renderPhone();
  }));

  buzzBtn.addEventListener("click", () => {
    if (myTeam === null || !client) return;
    client.send({ type: "buzz", team: myTeam, at: Date.now() });
    buzzBtn.disabled = true;
    try { navigator.vibrate && navigator.vibrate(150); } catch {}
  });

  renderPhone();
})();

// ---------- باركود الحكم: التحكم من تلفون الحكم ----------
(function initJudgeRemote() {
  const params = new URLSearchParams(location.search);
  if (params.get("buzzer")) return;
  const judgeRoom = params.get("judge");

  if (judgeRoom) {
    Object.values(screens).forEach((el) => { el.hidden = true; });
    document.querySelector("#judgePhoneScreen").hidden = false;
    if (false) {
      document.querySelector("#judgePhoneHint").textContent = "تعذر تحميل خدمة التحكم، حدّث الصفحة.";
      return;
    }
    let client = null;
    client = peerClient(`alabi-judge-${judgeRoom}`, (state) => {
      if (!state || state.type !== "state") return;
      document.querySelector("#judgeStateTitle").textContent = state.title || "";
      document.querySelector("#judgeStateMeta").textContent = state.meta || "";
      document.querySelector("#judgeStateQuestion").textContent = state.question || "";
      document.querySelector("#judgeStateAnswer").textContent = state.answer || "—";
      document.querySelector("#judgeStateStatus").textContent = state.status || "";
      document.querySelector("#judgePhoneHint").textContent = "متصل بالشاشة ✅";
      const list = document.querySelector("#judgeActionsList");
      list.replaceChildren();
      (state.actions || []).forEach((action) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = action.label;
        if (action.primary) btn.className = "primary-action";
        btn.disabled = Boolean(action.disabled);
        btn.addEventListener("click", () => client.send({ type: "cmd", action: action.id, at: Date.now() }));
        list.append(btn);
      });
    }, () => {
      client.send({ type: "join" });
      const joinTimer = setInterval(() => {
        if (document.querySelector("#judgeActionsList").children.length) { clearInterval(joinTimer); return; }
        client.send({ type: "join" });
      }, 3000);
    });
    return;
  }

  const room = Math.random().toString(36).slice(2, 8).toUpperCase();
  const judgeUrl = `${location.origin}${location.pathname}?judge=${room}&v=20270101-39`;
  const roomCodeEl = document.querySelector("#judgeRoomCode");
  if (roomCodeEl) roomCodeEl.textContent = room;
  const qrImg = document.querySelector("#judgeQr");
  if (qrImg) {
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=8&data=${encodeURIComponent(judgeUrl)}`;
  }
  if (false) return;

  const ACTION_IDS = [
    "toPickBtn", "confirmPickBtn", "showAnswerBtn",
    "team1WinsBtn", "team2WinsBtn", "noWinnerBtn", "confirmJudgeBtn",
    "buzzerStartBtn", "unlockTeam1Btn", "unlockTeam2Btn",
    "manualBuzz1Btn", "manualBuzz2Btn",
    "buzzerCorrectBtn", "buzzerWrongBtn", "buzzerResumeBtn",
    "buzzerFinishBtn", "buzzerNoWinnerBtn", "finishBtn", "restartBtn",
"auctionTeam1Btn", "auctionTeam2Btn", "auctionBidMinusBtn", "auctionBidPlusBtn",
    "auctionStartBtn", "auctionCorrectBtn", "auctionFinishBtn"
  ];
  const isVisible = (el) => {
    let node = el;
    while (node && node !== document.body) {
      if (node.hidden) return false;
      node = node.parentElement;
    }
    return Boolean(el);
  };

  function collectActions() {
    const actions = [];
    document.querySelectorAll(".category-choice").forEach((btn, i) => {
      if (isVisible(btn)) actions.push({ id: `cat-${i}`, label: btn.textContent.trim(), disabled: btn.disabled, primary: btn.classList.contains("selected") });
    });
    const headers = [...document.querySelectorAll(".board-header")].map((h) => h.textContent.trim());
    document.querySelectorAll(".cell").forEach((btn, i) => {
      if (isVisible(btn) && !btn.disabled) {
        actions.push({ id: `cell-${i}`, label: `${boardCategories[i % 6]?.name || ""} ${btn.textContent.trim()}`, disabled: false });
      }
    });
    ACTION_IDS.forEach((id) => {
      const btn = document.getElementById(id);
      if (isVisible(btn)) {
        actions.push({ id, label: btn.textContent.trim(), disabled: btn.disabled, primary: btn.classList.contains("primary") });
      }
    });
    return actions;
  }

  function currentScreen() {
    return Object.entries(screens).find(([, el]) => !el.hidden)?.[0] || "";
  }

  let host = null;
  function publishState(force) {
    if (!host) return;
    const screen = currentScreen();
    const text = (sel) => document.querySelector(sel)?.textContent.trim() || "";
    let title = "العابي";
    let meta = "";
    let question = "";
    let answer = "";
    let status = "";
    if (screen === "setup") { title = "إعداد اللعبة"; meta = "اكتب أسماء الفرق على الشاشة، وبعدها ابدأ اختيار الفئات من عندك."; }
    if (screen === "pick") { title = text("#pickTitle"); meta = `${text("#pickHint")} (${text("#pickCount")})`; }
    if (screen === "board") {
      title = text("#turnText");
      meta = `${text("#team1Name")}: ${text("#team1Score")} — ${text("#team2Name")}: ${text("#team2Score")} • ${text("#remainingText")}. اختر سؤالًا من عندك.`;
    }
    if (screen === "question") {
      title = "سؤال";
      meta = text("#questionMeta");
      question = text("#questionText");
      answer = text("#answerText");
      status = [text("#buzzerStatus"), text("#buzzerOrder"), text("#buzzerJoined"), text("#auctionStatus"), text("#auctionProgress")].filter(Boolean).join(" • ");
    }
    if (screen === "result") {
      title = text("#resultTitle");
      meta = `${text("#finalTeam1Name")}: ${text("#finalTeam1Score")} — ${text("#finalTeam2Name")}: ${text("#finalTeam2Score")}`;
    }
    const payload = { type: "state", title, meta, question, answer, status, actions: collectActions() };
    const serialized = JSON.stringify(payload);
    if (!force && serialized === publishState.lastSent && Date.now() - (publishState.lastAt || 0) < 8000) return;
    publishState.lastSent = serialized;
    publishState.lastAt = Date.now();
    host.broadcast(payload);
  }

  host = peerHost(`alabi-judge-${room}`, (data) => {
    if (!data) return;
    if (data.type === "join") {
      document.body.classList.add("judge-connected");
      const note = document.querySelector("#judgeConnected");
      if (note) note.textContent = "الحكم دخل ✅ التحكم صار من تلفونه، والشاشة تعرض السؤال والإجابة بس.";
      publishState(true);
      return;
    }
    if (data.type !== "cmd" || !data.action) return;
    if (data.action.startsWith("cat-")) {
      document.querySelectorAll(".category-choice")[Number(data.action.slice(4))]?.click();
    } else if (data.action.startsWith("cell-")) {
      document.querySelectorAll(".cell")[Number(data.action.slice(5))]?.click();
    } else {
      document.getElementById(data.action)?.click();
    }
    setTimeout(publishState, 80);
  });
  document.addEventListener("click", () => setTimeout(publishState, 80));
  setInterval(publishState, 1000);
})();
