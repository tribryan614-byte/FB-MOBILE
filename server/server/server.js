
const WebSocket = require("ws");

const PORT = process.env.PORT || 3000;
const wss = new WebSocket.Server({ port: PORT });

const rooms = new Map();

function send(ws, data) {
    if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(data));
    }
}

function broadcast(room, data) {
    const players = rooms.get(room);
    if (!players) return;

    for (const player of players.values()) {
        send(player.ws, data);
    }
}

wss.on("connection", (ws) => {
    let currentRoom = null;
    let playerId = null;

    ws.on("message", (message) => {
        let data;

        try {
            data = JSON.parse(message);
        } catch {
            send(ws, { type: "error", message: "Data tidak valid" });
            return;
        }

        if (data.type === "join") {
            const name = String(data.name || "Player").slice(0, 16);
            const room = String(data.room || "").slice(0, 20);

            if (!room) {
                send(ws, { type: "error", message: "Kode room kosong" });
                return;
            }

            if (!rooms.has(room)) rooms.set(room, new Map());

            const players = rooms.get(room);

            if (players.size >= 4) {
                send(ws, { type: "error", message: "Room penuh" });
                return;
            }

            playerId = Math.random().toString(36).slice(2, 10);
            currentRoom = room;

            players.set(playerId, {
                id: playerId,
                name,
                x: 50,
                y: 50,
                ws
            });

            send(ws, {
                type: "joined",
                id: playerId,
                room,
                players: [...players.values()].map(p => ({
                    id: p.id,
                    name: p.name,
                    x: p.x,
                    y: p.y
                }))
            });

            broadcast(room, {
                type: "playerJoined",
                id: playerId,
                name
            });
        }

        if (data.type === "move" && currentRoom && playerId) {
            const players = rooms.get(currentRoom);
            const player = players?.get(playerId);

            if (!player) return;

            player.x = Math.max(0, Math.min(100, Number(data.x) || 0));
            player.y = Math.max(0, Math.min(100, Number(data.y) || 0));

            broadcast(currentRoom, {
                type: "move",
                id: playerId,
                x: player.x,
                y: player.y
            });
        }
    });

    ws.on("close", () => {
        if (!currentRoom || !playerId) return;

        const players = rooms.get(currentRoom);
        if (!players) return;

        players.delete(playerId);

        broadcast(currentRoom, {
            type: "playerLeft",
            id: playerId
        });

        if (players.size === 0) rooms.delete(currentRoom);
    });
});

console.log("REY GAME SERVER berjalan di port " + PORT);
