let startTime;
let level = 1;
let currentText = "";
let correctChars = 0;
let totalTyped = 0;

const targetTextDiv = document.getElementById("target-text");
const input = document.getElementById("typing-input");
const wpmSpan = document.getElementById("wpm");
const accSpan = document.getElementById("accuracy");
const levelSpan = document.getElementById("level");
const feedbackDiv = document.getElementById("ai-feedback");
const startBtn = document.getElementById("start-btn");

function startGame() {
  level = 1;
  levelSpan.textContent = level;
  startTime = Date.now();
  input.value = "";
  input.disabled = false;
  nextRound();
}

function nextRound() {
  currentText = generateAdaptiveText(level);
  targetTextDiv.textContent = currentText;
  input.value = "";
}

input.addEventListener("input", () => {
  let typed = input.value;
  totalTyped++;

  let index = typed.length - 1;
  if (index >= 0 && index < currentText.length) {
    recordKeystroke(currentText[index], typed[index]);
    if (typed[index] === currentText[index]) {
      correctChars++;
    }
  }

  updateStats();

  if (typed === currentText) {
    level++;
    levelSpan.textContent = level;
    feedbackDiv.textContent = aiFeedback();
    nextRound();
  }
});

function updateStats() {
  let elapsedMinutes = (Date.now() - startTime) / 60000;
  let wpm = Math.round((correctChars / 5) / elapsedMinutes);
  let accuracy = Math.round((correctChars / totalTyped) * 100) || 100;

  wpmSpan.textContent = wpm;
  accSpan.textContent = accuracy;
}

startBtn.addEventListener("click", startGame);
