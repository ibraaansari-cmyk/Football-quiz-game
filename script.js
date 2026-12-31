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
let judgeMarks = [null, null];

function showScreen(name) {
  Object.entries(screens).forEach(([key, element]) => {
    element.hidden = key !== name;
  });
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
    button.innerHTML = `<span aria-hidden="true">${category.icon}</span>${category.name}`;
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

function confirmPick() {
  teams[pickingTeamIndex].categoryIds = [...selectedCategoryIds];
  selectedCategoryIds = [];

  if (pickingTeamIndex === 0) {
    pickingTeamIndex = 1;
    renderPickScreen();
    return;
  }

  boardCategories = teams.flatMap((team, ownerIndex) =>
    team.categoryIds.map((id) => ({ ...categoryById(id), ownerIndex }))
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
    header.innerHTML = `<span>${category.icon} ${category.name}</span><small>فئة ${teams[category.ownerIndex].name}</small>`;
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
  const videoWrap = document.querySelector("#videoWrap");
  const videoFrame = document.querySelector("#videoFrame");
  if (item.video) {
    videoFrame.src = `https://www.youtube-nocookie.com/embed/${item.video}?rel=0`;
    videoWrap.hidden = false;
  } else {
    videoFrame.removeAttribute("src");
    videoWrap.hidden = true;
  }
  judgeMarks = [null, null];
  document.querySelector("#answerBox").hidden = true;
  document.querySelector("#judgeActions").hidden = true;
  document.querySelector("#answerHint").hidden = false;
  document.querySelector("#showAnswerBtn").hidden = false;
  document.querySelector("#judgeTeam1Name").textContent = teams[0].name;
  document.querySelector("#judgeTeam2Name").textContent = teams[1].name;
  renderJudgeMarks();
  showScreen("question");
}

function renderJudgeMarks() {
  const buttons = [
    [document.querySelector("#team1CorrectBtn"), document.querySelector("#team1WrongBtn")],
    [document.querySelector("#team2CorrectBtn"), document.querySelector("#team2WrongBtn")]
  ];
  buttons.forEach(([correctBtn, wrongBtn], teamIndex) => {
    correctBtn.classList.toggle("selected", judgeMarks[teamIndex] === true);
    wrongBtn.classList.toggle("selected", judgeMarks[teamIndex] === false);
    correctBtn.setAttribute("aria-pressed", String(judgeMarks[teamIndex] === true));
    wrongBtn.setAttribute("aria-pressed", String(judgeMarks[teamIndex] === false));
  });
  document.querySelector("#confirmJudgeBtn").disabled = judgeMarks.includes(null);
}

function markTeam(teamIndex, isCorrect) {
  judgeMarks[teamIndex] = isCorrect;
  renderJudgeMarks();
}

function judgeAnswer() {
  if (!activeCell || judgeMarks.includes(null)) return;
  document.querySelector("#videoFrame").removeAttribute("src");
  document.querySelector("#videoWrap").hidden = true;
  judgeMarks.forEach((isCorrect, teamIndex) => {
    if (isCorrect) teams[teamIndex].score += activeCell.item.points;
  });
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
  document.querySelector("#answerBox").hidden = false;
  document.querySelector("#judgeActions").hidden = false;
  document.querySelector("#answerHint").hidden = true;
  document.querySelector("#showAnswerBtn").hidden = true;
});
document.querySelector("#team1CorrectBtn").addEventListener("click", () => markTeam(0, true));
document.querySelector("#team1WrongBtn").addEventListener("click", () => markTeam(0, false));
document.querySelector("#team2CorrectBtn").addEventListener("click", () => markTeam(1, true));
document.querySelector("#team2WrongBtn").addEventListener("click", () => markTeam(1, false));
document.querySelector("#confirmJudgeBtn").addEventListener("click", judgeAnswer);
document.querySelector("#finishBtn").addEventListener("click", showResult);
document.querySelector("#restartBtn").addEventListener("click", () => showScreen("setup"));
