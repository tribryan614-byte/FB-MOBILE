const ReyUI = {
    updateScore(score) {
        const element = document.getElementById("myScore");

        if (element) {
            element.textContent = "SCORE: " + score;
        }
    },

    updatePlayerList(players) {
        const list = document.getElementById("playerList");

        if (!list) return;

        list.innerHTML = "";

        players.forEach(player => {
            const item = document.createElement("div");

            item.className = "player-item";
            item.textContent = player.name;

            list.appendChild(item);
        });
    },

    showMessage(message) {
        showStatus(message);
    }
};

function updatePlayerList(players) {
    ReyUI.updatePlayerList(players);
}
