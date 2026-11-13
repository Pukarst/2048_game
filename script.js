const board = document.getElementById('game-board');
const scoreDisplay = document.getElementById('score');
const scoreIncreaseDisplay = document.getElementById('score-increase');
const restartButton = document.getElementById('restart-button');
const themeButton = document.getElementById('theme-button');
const elapsedTimeDisplay = document.getElementById('elapsed-time');
const timerContainer = document.querySelector('.timer-container');
const gameOverDialog = GameOverDialog;

const boardSize = 4;
let score = 0;
let moveCount = 0;
let tiles = [];
let gameOver = false;
let winAnnounced = false;
let timerInterval = null;
let timerStartedAt = null;
let scoreIncreaseTimeout = null;
let pointerStart = null;

function showScoreIncrease(amount) {
    if (scoreIncreaseTimeout !== null) window.clearTimeout(scoreIncreaseTimeout);

    scoreIncreaseDisplay.textContent = `+${amount}`;
    scoreIncreaseDisplay.classList.remove('is-visible');
    void scoreIncreaseDisplay.offsetWidth;
    scoreIncreaseDisplay.classList.add('is-visible');

    scoreIncreaseTimeout = window.setTimeout(() => {
        scoreIncreaseDisplay.textContent = '';
        scoreIncreaseDisplay.classList.remove('is-visible');
        scoreIncreaseTimeout = null;
    }, 950);
}

function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
}

function getElapsedSeconds() {
    if (timerStartedAt === null) return 0;
    return Math.floor((Date.now() - timerStartedAt) / 1000);
}

function updateTimer() {
    if (timerStartedAt === null) return;
    elapsedTimeDisplay.textContent = formatTime(getElapsedSeconds());
}

function startTimer() {
    if (timerStartedAt !== null) return;
    timerStartedAt = Date.now();
    timerContainer.classList.add('is-running');
    timerInterval = window.setInterval(updateTimer, 250);
}

function resetTimer() {
    if (timerInterval !== null) window.clearInterval(timerInterval);
    timerInterval = null;
    timerStartedAt = null;
    timerContainer.classList.remove('is-running');
    elapsedTimeDisplay.textContent = '00:00';
}

function setTheme(isDark) {
    document.body.classList.toggle('dark-theme', isDark);
    GameNavbar.setThemeIcon(themeButton, isDark);
    localStorage.setItem('2048-theme', isDark ? 'dark' : 'light');
}

setTheme(localStorage.getItem('2048-theme') === 'dark');
themeButton.addEventListener('click', () => {
    setTheme(!document.body.classList.contains('dark-theme'));
});

function initializeGame() {
    score = 0;
    moveCount = 0;
    if (scoreIncreaseTimeout !== null) window.clearTimeout(scoreIncreaseTimeout);
    scoreIncreaseTimeout = null;
    scoreIncreaseDisplay.textContent = '';
    scoreIncreaseDisplay.classList.remove('is-visible');
    gameOver = false;
    winAnnounced = false;
    resetTimer();
    if (gameOverDialog.isOpen) gameOverDialog.close();
    tiles = [];
    board.innerHTML = '';

    for (let i = 0; i < boardSize * boardSize; i++) {
        const tile = GameTile.create();
        tiles.push(tile);
        board.appendChild(tile);
    }

    addRandomTile();
    addRandomTile();
    updateBoard();
}

function addRandomTile() {
    const emptyTiles = tiles.filter(tile => Number(tile.dataset.value) === 0);
    if (emptyTiles.length === 0) return;

    const randomTile = emptyTiles[Math.floor(Math.random() * emptyTiles.length)];
    randomTile.dataset.value = Math.random() < 0.9 ? '2' : '4';
}

function updateBoard() {
    const previousScore = Number(scoreDisplay.textContent);

    tiles.forEach(tile => {
        GameTile.render(tile, Number(tile.dataset.value));
    });

    scoreDisplay.textContent = score;
    if (score > previousScore) {
        showScoreIncrease(score - previousScore);
        scoreDisplay.classList.remove('score-pop');
        void scoreDisplay.offsetWidth;
        scoreDisplay.classList.add('score-pop');
    }
}

function getLineIndices(direction, lineNumber) {
    const indices = [];
    for (let offset = 0; offset < boardSize; offset++) {
        let row;
        let column;

        if (direction === 'left' || direction === 'right') {
            row = lineNumber;
            column = direction === 'left' ? offset : boardSize - 1 - offset;
        } else {
            column = lineNumber;
            row = direction === 'up' ? offset : boardSize - 1 - offset;
        }

        indices.push(row * boardSize + column);
    }
    return indices;
}

function mergeLine(line) {
    const compacted = line.filter(value => value !== 0);
    const merged = [];

    for (let i = 0; i < compacted.length; i++) {
        if (compacted[i] === compacted[i + 1]) {
            const value = compacted[i] * 2;
            merged.push(value);
            score += value;
            i++;
        } else {
            merged.push(compacted[i]);
        }
    }

    while (merged.length < boardSize) merged.push(0);
    return merged;
}

function move(direction) {
    if (gameOver) {
        if (!gameOverDialog.isOpen) gameOverDialog.show();
        return;
    }

    let moved = false;
    for (let lineNumber = 0; lineNumber < boardSize; lineNumber++) {
        const indices = getLineIndices(direction, lineNumber);
        const previous = indices.map(index => Number(tiles[index].dataset.value));
        const next = mergeLine(previous);

        indices.forEach((index, offset) => {
            if (previous[offset] !== next[offset]) moved = true;
            tiles[index].dataset.value = String(next[offset]);
        });
    }

    if (moved) {
        moveCount++;
        startTimer();
        addRandomTile();
        updateBoard();
        checkGameOver();

        if (!gameOver && !winAnnounced && tiles.some(tile => Number(tile.dataset.value) >= 2048)) {
            winAnnounced = true;
            gameOverDialog.showWin({
                score,
                time: formatTime(getElapsedSeconds()),
                moves: moveCount
            });
        }
    }
}

function checkGameOver() {
    const values = tiles.map(tile => Number(tile.dataset.value));
    const hasEmptyTile = values.includes(0);
    const hasAvailableMerge = values.some((value, index) => {
        const row = Math.floor(index / boardSize);
        const column = index % boardSize;
        return (column < boardSize - 1 && value === values[index + 1]) ||
            (row < boardSize - 1 && value === values[index + boardSize]);
    });

    if (!hasEmptyTile && !hasAvailableMerge) {
        gameOver = true;
        updateTimer();
        if (timerInterval !== null) window.clearInterval(timerInterval);
        timerInterval = null;
        timerContainer.classList.remove('is-running');
        gameOverDialog.show({
            score,
            time: formatTime(getElapsedSeconds()),
            moves: moveCount
        });
    }
}

document.addEventListener('keydown', event => {
    if (event.target.closest('dialog')) return;

    const directions = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right'
    };
    const direction = directions[event.key];
    if (!direction) return;

    event.preventDefault();
    move(direction);
});

board.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') return;
    pointerStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
    board.setPointerCapture(event.pointerId);
});

board.addEventListener('pointerup', event => {
    if (!pointerStart || pointerStart.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    pointerStart = null;

    if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 30) return;
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
        move(deltaX > 0 ? 'right' : 'left');
    } else {
        move(deltaY > 0 ? 'down' : 'up');
    }
});

board.addEventListener('pointercancel', () => {
    pointerStart = null;
});

initializeGame();
restartButton.addEventListener('click', initializeGame);
gameOverDialog.element.addEventListener('restart', initializeGame);
gameOverDialog.element.addEventListener('close', () => board.focus());
