const cells = document.querySelectorAll(".cell");
const playBtn = document.querySelector("#playBtn");
const gameInfo = document.querySelector("#gameInfo");
const winMatrix = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let beforeStart = ["", "", "", "", "", "", "", "", ""];

let isGameRunning = false;
let player = "x";

gemeStarted();

function gemeStarted() {
  cells.forEach((cell) => cell.addEventListener("click", cellCilicked));
  playBtn.addEventListener("click", playAgain);
  gameInfo.innerText = `Trun: ${player}`;
  isGameRunning = true;
}
function cellCilicked() {
  const index = this.getAttribute("cellIndex");
  if (beforeStart[index] != "" || !isGameRunning) return;
  updateCell(this, index);
  identifyWinner();
}
function swapPlayer() {
  player = player === "x" ? "o" : "x";
  gameInfo.innerText = `Turn: ${player}`;
}
function updateCell(clicked, index) {
  beforeStart[index] = player;
  clicked.innerText = player;
  if (player == "x") {
    clicked.style.cssText += "color:white;background-color:red";
  }
  if (player == "o") {
    clicked.style.cssText += "color:white;background-color:blue";
  }
}
function playAgain() {
  cells.forEach((cell) => (cell.innerText = ""));
  beforeStart = ["", "", "", "", "", "", "", "", ""];
  gameInfo.innerText = `Turn: ${player}`;
  cells.forEach(
    (cell) =>
      (cell.style.cssText += "background-color:white;border:2px solid black;"),
  );
}
function identifyWinner() {
  let winner = false;
  for (i = 0; i < winMatrix.length; i++) {
    const checkWinMatrix = winMatrix[i];

    const firsts = beforeStart[checkWinMatrix[0]];
    const seconds = beforeStart[checkWinMatrix[1]];
    const thrids = beforeStart[checkWinMatrix[2]];

    if (firsts === "" || seconds === "" || thrids === "") continue;
    if (firsts === seconds && seconds === thrids) {
      winner = true;
      break;
    }
  }
  if (winner) {
    gameInfo.innerText = ` ${player} Wins`;
  } else if (!beforeStart.includes("")) {
    gameInfo.innerText = "'Draw' restart again";
  } else swapPlayer();
}
