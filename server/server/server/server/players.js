const players = new Map();

function createPlayer(id, name) {
    const player = {
        id,
        name: String(name).slice(0, 16),
        x: 50,
        y: 50,
        score: 0
    };

    players.set(id, player);

    return player;
}

function getPlayer(id) {
    return players.get(id) || null;
}

function updatePosition(id, x, y) {
    const player = getPlayer(id);

    if (!player) return false;

    player.x = Math.max(0, Math.min(100, Number(x) || 0));
    player.y = Math.max(0, Math.min(100, Number(y) || 0));

    return true;
}

function removePlayer(id) {
    players.delete(id);
}

module.exports = {
    createPlayer,
    getPlayer,
    updatePosition,
    removePlayer
};
