// Reusable modal for showing a completed game's summary.
window.GameOverDialog = (() => {
    const host = document.getElementById('game-over-root');
    const dialog = document.createElement('dialog');
    dialog.className = 'game-over-overlay';
    dialog.setAttribute('aria-labelledby', 'game-over-title');
    dialog.innerHTML = `
        <div class="game-over-card">
            <button class="icon-button help-dialog-close game-over-close" type="button" data-action="close" aria-label="Close game summary" title="Close">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
            </button>
            <div class="game-over-icon" data-summary="icon" aria-hidden="true">!</div>
            <h1 id="game-over-title" data-summary="title">Game over</h1>
            <p data-summary="message">No more moves left. Here's your game summary:</p>
            <div class="game-over-stats">
                <div class="game-over-stat">
                    <span>Final score</span>
                    <strong data-summary="score">0</strong>
                </div>
                <div class="game-over-stat">
                    <span>Time played</span>
                    <strong data-summary="time">00:00</strong>
                </div>
                <div class="game-over-stat">
                    <span>Moves</span>
                    <strong data-summary="moves">0</strong>
                </div>
            </div>
            <button type="button" data-action="continue" hidden>Keep Playing</button>
            <button type="button" data-action="restart">Play Again</button>
        </div>`;

    const scoreOutput = dialog.querySelector('[data-summary="score"]');
    const timeOutput = dialog.querySelector('[data-summary="time"]');
    const movesOutput = dialog.querySelector('[data-summary="moves"]');
    const iconOutput = dialog.querySelector('[data-summary="icon"]');
    const titleOutput = dialog.querySelector('[data-summary="title"]');
    const messageOutput = dialog.querySelector('[data-summary="message"]');
    const playAgainButton = dialog.querySelector('[data-action="restart"]');
    const continueButton = dialog.querySelector('[data-action="continue"]');
    let lastSummary = { score: 0, time: '00:00', moves: 0 };

    dialog.querySelector('[data-action="close"]').addEventListener('click', () => dialog.close());
    playAgainButton.addEventListener('click', () => {
        dialog.dispatchEvent(new CustomEvent('restart', { bubbles: true }));
    });
    continueButton.addEventListener('click', () => dialog.close());

    host.appendChild(dialog);

    function updateSummary(summary) {
        lastSummary = { ...summary };
        scoreOutput.textContent = lastSummary.score;
        timeOutput.textContent = lastSummary.time;
        movesOutput.textContent = lastSummary.moves;
    }

    function open() {
        if (!dialog.open) dialog.showModal();
        (dialog.classList.contains('is-win') ? continueButton : playAgainButton).focus();
    }

    function show(summary = lastSummary) {
        updateSummary(summary);
        dialog.classList.remove('is-win');
        iconOutput.textContent = '!';
        titleOutput.textContent = 'Game over';
        messageOutput.textContent = "No more moves left. Here's your game summary:";
        continueButton.hidden = true;
        playAgainButton.hidden = false;
        open();
    }

    function showWin(summary = lastSummary) {
        updateSummary(summary);
        dialog.classList.add('is-win');
        iconOutput.textContent = '2048';
        titleOutput.textContent = 'You made it to 2048!';
        messageOutput.textContent = 'Amazing work! Keep playing to build an even higher score.';
        continueButton.hidden = false;
        playAgainButton.hidden = true;
        open();
    }

    function close() {
        if (dialog.open) dialog.close();
    }

    return {
        element: dialog,
        show,
        showWin,
        close,
        get isOpen() {
            return dialog.open;
        }
    };
})();
