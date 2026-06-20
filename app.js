let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let statusEl = document.querySelector("#status");

let turnO = true; 
let gameOver = false;

const winpattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

let board = Array(9).fill(null); 

const setStatus = (message) => {
  if (!statusEl) return;
  statusEl.textContent = message;
};

const disableAllBoxes = () => {
  boxes.forEach((b) => (b.disabled = true));
};

const checkGameState = () => {
  // check winner
  for (const pattern of winpattern) {
    const [a, b, c] = pattern;
    const v1 = board[a];
    const v2 = board[b];
    const v3 = board[c];

    if (v1 && v1 === v2 && v1 === v3) {
      gameOver = true;
      setStatus(`${v1} wins!`);
      disableAllBoxes();
      return;
    }
  }

  // check draw
  const isBoardFull = board.every((cell) => cell !== null);
  if (isBoardFull) {
    gameOver = true;
    setStatus(`Draw!`);
    disableAllBoxes();
  }
};

const handleBoxClick = (box, index) => {
  if (gameOver) return;
  if (board[index] !== null) return;

  const symbol = turnO ? "O" : "X";
  box.innerText = symbol;
  box.disabled = true;
  board[index] = symbol;

  // next turn
  turnO = !turnO;

  checkGameState();
};

boxes.forEach((box, index) => {
  box.addEventListener("click", () => handleBoxClick(box, index));
});

resetbtn.addEventListener("click", () => {
  gameOver = false;
  turnO = true;
  board = Array(9).fill(null);

  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
  });

  setStatus("");
});

setStatus("");

