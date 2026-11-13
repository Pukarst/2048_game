// Reusable tile component for creating and rendering 2048 board cells.
window.GameTile = (() => {
    function create(value = 0) {
        const tile = document.createElement('div');
        tile.classList.add('tile');
        render(tile, value);
        return tile;
    }

    function render(tile, value) {
        tile.dataset.value = String(value);
        tile.textContent = value === 0 ? '' : value;
        tile.className = 'tile';

        if (value > 0) tile.classList.add(`tile-${value}`);
    }

    return { create, render };
})();
