const WINNING_SCORE = 20;
const GAME_TIME = 30;
const SPAWN_SPEED = 850;
const WATER_CAN_IMAGE = "water-can-transparent.png";

const winningMessages = [
  "You did it! Clean water champion!",
  "Amazing work. You reached the goal!",
  "Victory! Those cans never stood a chance."
];

const losingMessages = [
  "Nice effort. Try again and go for 20!",
  "So close. Start another round and keep collecting!",
  "Good hustle. Give it another shot!"
];

let currentCans = 0;
let timeLeft = GAME_TIME;
let gameActive = false;
let spawnInterval;
let timerInterval;

const grid = document.querySelector(".game-grid");
const scoreDisplay = document.getElementById("current-cans");
const timerDisplay = document.getElementById("timer");
const messageDisplay = document.getElementById("game-message");
const startButton = document.getElementById("start-game");

function createGrid() {
  grid.innerHTML = "";

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.className = "grid-cell";
    grid.appendChild(cell);
  }
}

function updateStats() {
  scoreDisplay.textContent = currentCans;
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
  currentCans = 0;
  timeLeft = GAME_TIME;
  gameActive = true;

  clearInterval(spawnInterval);
  clearInterval(timerInterval);
  createGrid();
  updateStats();

  messageDisplay.textContent = "Go!";
  messageDisplay.classList.remove("is-losing");
  startButton.disabled = true;

  spawnWaterCan();
  spawnInterval = setInterval(spawnWaterCan, SPAWN_SPEED);
  startTimer();
}

function endGame() {
  if (!gameActive) return;

  gameActive = false;
  clearInterval(spawnInterval);
  clearInterval(timerInterval);
  clearWaterCans();

  const playerWon = currentCans >= WINNING_SCORE;
  const message = playerWon
    ? getRandomMessage(winningMessages)
    : getRandomMessage(losingMessages);

  messageDisplay.textContent = message;
  messageDisplay.classList.toggle("is-losing", !playerWon);
  startButton.disabled = false;
  startButton.textContent = "Play Again";
}

grid.addEventListener("click", (event) => {
  if (!gameActive || !event.target.classList.contains("water-can")) return;

  currentCans += 1;
  updateStats();
  clearInterval(spawnInterval);
  spawnWaterCan();
  spawnInterval = setInterval(spawnWaterCan, SPAWN_SPEED);
});

startButton.addEventListener("click", startGame);

createGrid();
updateStats();