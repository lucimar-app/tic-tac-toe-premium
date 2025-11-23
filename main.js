import './style.css'

const app = document.querySelector('#app');
const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');
const winnerModal = document.getElementById('winnerModal');
const winnerText = document.getElementById('winnerText');
const newGameBtn = document.getElementById('newGameBtn');

let board = Array(9).fill(null);
let currentPlayer = 'X';
let isGameActive = true;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function initGame() {
    boardElement.innerHTML = '';
    board = Array(9).fill(null);
    currentPlayer = 'X';
    isGameActive = true;
    updateStatus();
    closeModal();
    
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.index = i;
        cell.addEventListener('click', handleCellClick);
        boardElement.appendChild(cell);
    }
}

function handleCellClick(e) {
    const cell = e.target;
    const index = cell.dataset.index;

    if (board[index] !== null || !isGameActive) {
        return;
    }

    board[index] = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
    cell.classList.add('taken');
    cell.textContent = currentPlayer;

    checkResult();
}

function checkResult() {
    let roundWon = false;
    
    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        announceWinner(currentPlayer);
        isGameActive = false;
        return;
    }

    if (!board.includes(null)) {
        announceWinner('Draw');
        isGameActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateStatus();
}

function updateStatus() {
    statusElement.innerHTML = `Player <span class="current-player" style="color: var(--accent-${currentPlayer.toLowerCase()})">${currentPlayer}</span>'s Turn`;
}

function announceWinner(winner) {
    if (winner === 'Draw') {
        winnerText.textContent = "It's a Draw!";
    } else {
        winnerText.innerHTML = `<span style="color: var(--accent-${winner.toLowerCase()})">${winner}</span> Wins!`;
    }
    winnerModal.classList.add('show');
}

function closeModal() {
    winnerModal.classList.remove('show');
}

restartBtn.addEventListener('click', initGame);
newGameBtn.addEventListener('click', initGame);

// Initialize
initGame();
