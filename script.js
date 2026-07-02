const DIFFICULTY_SETTINGS = {
  easy: {
    label: "Easy",
    winningScore: 12,
    gameTime: 35,
    spawnSpeed: 1000
  },
  normal: {
    label: "Normal",
    winningScore: 20,
    gameTime: 30,
    spawnSpeed: 850
  },
  hard: {
    label: "Hard",
    winningScore: 28,
    gameTime: 25,
    spawnSpeed: 650
  }
};

const winningMessages = [
  "You did it! Clean water champion!",
  "Amazing work. You reached the goal!",
  "Victory! Those cans never stood a chance."
];

const losingMessages = [
  "Nice effort. Try again and go for the goal!",
  "So close. Start another round and keep collecting!",
  "Good hustle. Give it another shot!"
];

let selectedDifficulty = DIFFICULTY_SETTINGS.normal;
let currentCans = 0;
let timeLeft = selectedDifficulty.gameTime;
let gameActive = false;
let spawnInterval;
let timerInterval;

const grid = document.querySelector(".game-grid");
const scoreDisplay = document.getElementById("current-cans");
const goalDisplay = document.getElementById("goal-score");
const timerDisplay = document.getElementById("timer");
const messageDisplay = document.getElementById("game-message");
const startButton = document.getElementById("start-game");
const difficultySelect = document.getElementById("difficulty");
const difficultyDetails = document.getElementById("difficulty-details");

function createGrid() {
  grid.innerHTML = "";

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.className = "grid-cell";
    grid.appendChild(cell);
  }
}

function updateDifficultyDetails() {
  difficultyDetails.textContent = `${selectedDifficulty.label}: Score ${selectedDifficulty.winningScore} in ${selectedDifficulty.gameTime} seconds.`;
}

function updateStats() {
  scoreDisplay.textContent = currentCans;
  goalDisplay.textContent = selectedDifficulty.winningScore;
  timerDisplay.textContent = timeLeft;
}

function getRandomMessage(messages) {
  return messages[Math.floor(Math.random() * messages.length)];
}

function clearWaterCans() {
  document.querySelectorAll(".grid-cell").forEach((cell) => {
    cell.classList.remove("has-can");
    cell.innerHTML = "";
  });
}

function spawnWaterCan() {
  if (!gameActive) return;

  const cells = document.querySelectorAll(".grid-cell");
  clearWaterCans();

  const randomCell = cells[Math.floor(Math.random() * cells.length)];
  randomCell.classList.add("has-can");
  randomCell.innerHTML = '<button class="water-can" type="button" aria-label="Collect water can"></button>';
}

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft -= 1;
    updateStats();

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function startGame() {
  selectedDifficulty = DIFFICULTY_SETTINGS[difficultySelect.value];
  currentCans = 0;
  timeLeft = selectedDifficulty.gameTime;
  gameActive = true;

  clearInterval(spawnInterval);
  clearInterval(timerInterval);
  createGrid();
  updateDifficultyDetails();
  updateStats();

  messageDisplay.textContent = "Go!";
  messageDisplay.classList.remove("is-losing");
  startButton.disabled = true;
  difficultySelect.disabled = true;

  spawnWaterCan();
  spawnInterval = setInterval(spawnWaterCan, selectedDifficulty.spawnSpeed);
  startTimer();
}

function endGame() {
  if (!gameActive) return;

  gameActive = false;
  clearInterval(spawnInterval);
  clearInterval(timerInterval);
  clearWaterCans();

  const playerWon = currentCans >= selectedDifficulty.winningScore;
  const message = playerWon
    ? getRandomMessage(winningMessages)
    : getRandomMessage(losingMessages);

  messageDisplay.textContent = message;
  messageDisplay.classList.toggle("is-losing", !playerWon);
  startButton.disabled = false;
  difficultySelect.disabled = false;
  startButton.textContent = "Play Again";
}

grid.addEventListener("click", (event) => {
  if (!gameActive || !event.target.classList.contains("water-can")) return;

  currentCans += 1;
  updateStats();
  clearInterval(spawnInterval);
  spawnWaterCan();
  spawnInterval = setInterval(spawnWaterCan, selectedDifficulty.spawnSpeed);
});

difficultySelect.addEventListener("change", () => {
  selectedDifficulty = DIFFICULTY_SETTINGS[difficultySelect.value];
  timeLeft = selectedDifficulty.gameTime;
  updateDifficultyDetails();
  updateStats();
});

startButton.addEventListener("click", startGame);

createGrid();
updateDifficultyDetails();
updateStats();
