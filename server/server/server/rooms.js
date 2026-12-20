const rooms = new Map();

const MAX_PLAYERS = 4;

function createRoom(roomId) {
    if (!roomId || rooms.has(roomId)) return false;

    rooms.set(roomId, new Map());
    return true;
}

function joinRoom(roomId, player) {
    const room = rooms.get(roomId);

    if (!room || room.size >= MAX_PLAYERS) return false;

    room.set(player.id, player);
    return true;
}

function leaveRoom(roomId, playerId) {
    const room = rooms.get(roomId);

    if (!room) return;

    room.delete(playerId);

    if (room.size === 0) {
        rooms.delete(roomId);
    }
}

function getPlayers(roomId) {
    return Array.from(rooms.get(roomId)?.values() || []);
}

module.exports = {
    rooms,
    createRoom,
    joinRoom,
    leaveRoom,
    getPlayers
};
