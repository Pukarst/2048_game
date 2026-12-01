# 2048 Game

A browser-based 2048 puzzle built with plain HTML, CSS, and JavaScript. It has a responsive board, light and dark themes, a game timer, score feedback, and a run summary when no moves remain.

**Play online:** [2048 Game](https://pukarst.github.io/2048_game/)

## Features

- Slide and merge numbered tiles on a 4×4 board.
- Play with keyboard arrow keys or swipe gestures on touch screens.
- Score points equal to the value of each tile created by a merge.
- Track valid moves and elapsed time; the timer starts on the first move that changes the board.
- Celebrate reaching 2048 and continue playing afterward.
- View the final score, time, and move count when the game ends.
- Switch between light and dark themes; light mode uses a calming sage and misty blue gradient, and the choice is saved in the browser.
- Use a consistent cursive typeface throughout the game.
- Read the rules in an accessible modal dialog.
- Respect reduced-motion settings for score and timer animations.
- Restart at any time.

## Play

Open `index.html` in a modern browser. No build step or dependencies are required.

Use the arrow keys or swipe on the board to slide all tiles. When two tiles with the same value meet, they merge into one tile with their values added together. A tile can merge only once per move. The game ends when the board is full and no neighboring tiles can merge.

## Project structure

```text
2048_game/
├── index.html
├── style.css
├── script.js
└── components/
    ├── game-over-dialog.js
    ├── navbar.js
    └── tile.js
```

The components use browser globals and load in order from `index.html`, before `script.js`:

- `GameTile.create(value)` creates a tile; `GameTile.render(tile, value)` updates it.
- `GameNavbar.create()` builds the title, help dialog, and theme controls. `GameNavbar.setThemeIcon(button, isDark)` updates the theme icon.
- `GameOverDialog.show({ score, time, moves })` displays the game-over summary; `showWin({ score, time, moves })` celebrates reaching 2048 and offers **Keep Playing**. It also exposes `close()`, `isOpen`, and an element that emits a `restart` event when **Play Again** is selected.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
