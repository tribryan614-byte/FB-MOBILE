const ReyGame = {
    connected: false,
    playing: false,
    playerId: null,
    nickname: "",
    roomCode: "",

    init() {
        document.addEventListener("DOMContentLoaded", () => {
            this.setupEvents();
        });
    },

    setupEvents() {
        document.getElementById("joinButton")
            ?.addEventListener("click", joinRoom);

        document.getElementById("createButton")
            ?.addEventListener("click", createRoom);

        document.getElementById("leaveButton")
            ?.addEventListener("click", leaveRoom);
    },

    enterGame(data) {
        this.connected = true;
        this.playing = true;
        this.playerId = data.id;

        document.getElementById("lobby").classList.add("hidden");
        document.getElementById("gameScreen").classList.remove("hidden");

        document.getElementById("roomTitle").textContent =
            "ROOM: " + this.roomCode;

        document.getElementById("myName").textContent =
            this.nickname;

        ReyPlayers.players.clear();

        (data.players || []).forEach(player => {
            ReyPlayers.create(player);
        });

        ReyControls.x = 50;
        ReyControls.y = 50;
    },

    exitGame() {
        this.connected = false;
        this.playing = false;
        this.playerId = null;

        document.getElementById("gameScreen").classList.add("hidden");
        document.getElementById("lobby").classList.remove("hidden");
    }
};

ReyGame.init();
