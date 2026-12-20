function showStatus(message) {
    const status = document.getElementById("status");
    if (status) status.textContent = message;
}

function createRoom() {
    const nickname = document.getElementById("nickname").value.trim();

    if (!nickname) {
        showStatus("Masukkan nickname terlebih dahulu");
        return;
    }

    ReyGame.nickname = nickname.slice(0, 16);
    ReyGame.roomCode = Math.random()
        .toString(36)
        .substring(2, 8)
        .toUpperCase();

    showStatus("Membuat room " + ReyGame.roomCode);
    ReyNetwork.connect();
}

function joinRoom() {
    const nickname = document.getElementById("nickname").value.trim();
    const room = document.getElementById("roomCode").value.trim();

    if (!nickname || !room) {
        showStatus("Nickname dan kode room wajib diisi");
        return;
    }

    ReyGame.nickname = nickname.slice(0, 16);
    ReyGame.roomCode = room.toUpperCase();

    showStatus("Menghubungkan ke room...");
    ReyNetwork.connect();
}

function leaveRoom() {
    ReyNetwork.disconnect();
    ReyPlayers.players.clear();
    ReyPlayers.render();
    ReyGame.exitGame();
    showStatus("Kamu telah keluar dari room");
}
