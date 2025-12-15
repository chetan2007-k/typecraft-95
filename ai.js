// AI Engine for TypeCraft-95

let errorMap = {};
let totalKeyPresses = {};

function recordKeystroke(expected, typed) {
  if (!totalKeyPresses[expected]) {
    totalKeyPresses[expected] = 0;
    errorMap[expected] = 0;
  }

  totalKeyPresses[expected]++;

  if (expected !== typed) {
    errorMap[expected]++;
  }
}

function getWeakKeys() {
  let weakKeys = [];
  for (let key in errorMap) {
    let errorRate = errorMap[key] / totalKeyPresses[key];
    if (errorRate > 0.3) {
      weakKeys.push(key);
    }
  }
  return weakKeys;
}

function generateAdaptiveText(level) {
  const baseWords = ["code", "java", "logic", "array", "loop", "retro", "ai"];
  let weakKeys = getWeakKeys();

  let words = [];
  for (let i = 0; i < 5 + level; i++) {
    let word = baseWords[Math.floor(Math.random() * baseWords.length)];
    if (weakKeys.length > 0 && Math.random() > 0.5) {
      word += weakKeys[Math.floor(Math.random() * weakKeys.length)];
    }
    words.push(word);
  }
  return words.join(" ");
}

function aiFeedback() {
  let weakKeys = getWeakKeys();
  if (weakKeys.length === 0) {
    return "AI: Typing stable. Increasing difficulty.";
  }
  return "AI: Focus on weak keys → " + weakKeys.join(", ");
}
