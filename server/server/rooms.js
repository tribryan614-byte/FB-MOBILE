
const rooms = new Map();

const MAX_PLAYERS = 4;

function createRoom(roomId) {
    if (!roomId) {
        return {
            success: false,
            message: "Kode room wajib diisi"
        };
    }

    if (rooms.has(roomId)) {
        return {
            success: false,
            message: "Room sudah tersedia"
        };
    }

    rooms.set(roomId, new Map());

    return {
        success: true,
        room: roomId,
        message: "Room berhasil dibuat"
    };
}

function joinRoom(roomId, player) {
    const room = rooms.get(roomId);

    if (!room) {
        return {
            success: false,
            message: "Room tidak ditemukan"
        };
    }

    if (room.size >= MAX_PLAYERS) {
        return {
            success: false,
            message: "Room sudah penuh"
        };
    }

    room.set(player.id, player);

    return {
        success: true,
        message: "Berhasil masuk room",
        players: Array.from(room.values())
    };
}

function leaveRoom(roomId, playerId) {
    const room = rooms.get(roomId);

    if (!room) return false;

    room.delete(playerId);

    if (room.size === 0) {
        rooms.delete(roomId);
    }

    return true;
}

function getPlayers(roomId) {
    const room = rooms.get(roomId);

    if (!room) return [];

    return Array.from(room.values());
}

module.exports = {
    createRoom,
    joinRoom,
    leaveRoom,
    getPlayers
};
