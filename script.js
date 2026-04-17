const cells = Array.from(document.querySelectorAll('.cell'));
const statusText = document.getElementById('status');
const resetButton = document.getElementById('resetButton');
const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
let boardState = Array(9).fill('');
let currentPlayer = 'X';
let gameActive = true;

function updateStatus(message) {
  statusText.textContent = message;
}

function checkWin() {
  return winningCombinations.some((combination) => {
    const [a, b, c] = combination;
    return (
      boardState[a] &&
      boardState[a] === boardState[b] &&
      boardState[a] === boardState[c]
    );
  });
}

function checkDraw() {
  return boardState.every((cell) => cell !== '');
}

function endGame(message) {
  gameActive = false;
  updateStatus(message);
  cells.forEach((cell) => {
    cell.disabled = true;
  });
}

function handleCellClick(event) {
  const cell = event.target;
  const index = Number(cell.dataset.cell);

  if (!gameActive || boardState[index]) {
    return;
  }

  boardState[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.disabled = true;

  if (checkWin()) {
    endGame(`Player ${currentPlayer} wins!`);
    return;
  }

  if (checkDraw()) {
    endGame("It's a draw!");
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus(`Player ${currentPlayer}'s turn`);
}

function resetGame() {
  boardState = Array(9).fill('');
  currentPlayer = 'X';
  gameActive = true;
  cells.forEach((cell) => {
    cell.textContent = '';
    cell.disabled = false;
  });
  updateStatus(`Player ${currentPlayer}'s turn`);
}

cells.forEach((cell) => cell.addEventListener('click', handleCellClick));
resetButton.addEventListener('click', resetGame);
