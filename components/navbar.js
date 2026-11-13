// Reusable game header with help and theme controls.
window.GameNavbar = (() => {
    const moonIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z"/></svg>';
    const sunIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>';

    function create() {
        const header = document.createElement('header');
        header.className = 'game-navbar';
        header.innerHTML = `
            <h1 class="navbar-title">2048 <span>Game</span></h1>
            <div class="navbar-actions">
                <button class="icon-button" id="help-button" type="button" aria-label="How to play" aria-haspopup="dialog" aria-controls="how-to-play-dialog" title="How to play">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.2 1.8c-1.2 1-1.8 1.4-1.8 2.7M12 17h.01"/></svg>
                </button>
                <button class="icon-button" id="theme-button" type="button" aria-label="Switch to dark theme" aria-pressed="false" title="Switch theme">
                    ${moonIcon}
                </button>
            </div>
            <dialog class="how-to-play-dialog" id="how-to-play-dialog" aria-labelledby="how-to-play-title">
                <div class="help-dialog-header">
                    <h2 id="how-to-play-title">How to Play</h2>
                    <button class="icon-button help-dialog-close" id="close-help-button" type="button" aria-label="Close instructions" title="Close">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
                    </button>
                </div>
                <div class="nav-help-panel">
                        <ul>
                            <li><strong>Goal:</strong> Make a tile worth 2048.</li>
                            <li><strong>Win:</strong> Reach 2048 to celebrate, then continue playing if you like.</li>
                            <li><strong>Move:</strong> Use the arrow keys or swipe on the board to slide every tile in that direction.</li>
                            <li><strong>Merge:</strong> Matching tiles combine when they collide. Each tile can merge only once per move.</li>
                            <li><strong>Score:</strong> Earn points equal to the value of each new tile created by a merge.</li>
                            <li><strong>Timer:</strong> Starts when you make your first move.</li>
                            <li><strong>Game over:</strong> The game ends when the board is full and no neighboring tiles can merge.</li>
                        </ul>
                </div>
            </dialog>`;

        const helpButton = header.querySelector('#help-button');
        const helpDialog = header.querySelector('#how-to-play-dialog');
        const closeHelpButton = header.querySelector('#close-help-button');

        helpButton.addEventListener('click', () => helpDialog.showModal());
        closeHelpButton.addEventListener('click', () => helpDialog.close());
        helpDialog.addEventListener('click', event => {
            if (event.target === helpDialog) helpDialog.close();
        });
        helpDialog.addEventListener('close', () => helpButton.focus());

        return header;
    }

    function setThemeIcon(button, isDark) {
        button.innerHTML = isDark ? sunIcon : moonIcon;
        button.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
        button.setAttribute('aria-pressed', String(isDark));
    }

    return { create, setThemeIcon };
})();

document.getElementById('game-navbar').appendChild(GameNavbar.create());
