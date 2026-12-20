
const players = new Map();

function createPlayer(id, name) {
    if (!id || !name) {
        return {
            success: false,
            message: "ID dan nama wajib diisi"
        };
    }

    const player = {
        id: String(id),
        name: String(name).slice(0, 16),
        x: 50,
        y: 50,
        score: 0,
        online: true
    };

    players.set(player.id, player);

    return {
        success: true,
        player
    };
}

function getPlayer(id) {
    return players.get(String(id)) || null;
}

function updatePosition(id, x, y) {
    const player = getPlayer(id);

    if (!player) return false;

    player.x = Math.max(0, Math.min(100, Number(x) || 0));
    player.y = Math.max(0, Math.min(100, Number(y) || 0));

    return true;
}

function addScore(id, amount) {
    const player = getPlayer(id);

    if (!player) return false;

    const points = Number(amount);

    if (!Number.isFinite(points) || points < 0 || points > 100) {
        return false;
    }

    player.score += points;

    return true;
}

function removePlayer(id) {
    return players.delete(String(id));
}

function getAllPlayers() {
    return Array.from(players.values());
}

module.exports = {
    createPlayer,
    getPlayer,
    updatePosition,
    addScore,
    removePlayer,
    getAllPlayers
};
const players = new Map();

function createPlayer(id, name) {
    if (!id || !name) {
        return {
            success: false,
            message: "ID dan nama wajib diisi"
        };
    }

    const player = {
        id: String(id),
        name: String(name).slice(0, 16),
        x: 50,
        y: 50,
        score: 0,
        online: true
    };

    players.set(player.id, player);

    return {
        success: true,
        player
    };
}

function getPlayer(id) {
    return players.get(String(id)) || null;
}

function updatePosition(id, x, y) {
    const player = getPlayer(id);

    if (!player) return false;

    player.x = Math.max(0, Math.min(100, Number(x) || 0));
    player.y = Math.max(0, Math.min(100, Number(y) || 0));

    return true;
}

function addScore(id, amount) {
    const player = getPlayer(id);

    if (!player) return false;

    const points = Number(amount);

    if (!Number.isFinite(points) || points < 0 || points > 100) {
        return false;
    }

    player.score += points;

    return true;
}

function removePlayer(id) {
    return players.delete(String(id));
}

function getAllPlayers() {
    return Array.from(players.values());
}

module.exports = {
    createPlayer,
    getPlayer,
    updatePosition,
    addScore,
    removePlayer,
    getAllPlayers
};
