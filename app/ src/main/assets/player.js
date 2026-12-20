const ReyPlayers = {
    players: new Map(),

    create(data) {
        if (!data || !data.id) return;

        this.players.set(data.id, {
            id: data.id,
            name: data.name || "Player",
            x: Number(data.x) || 50,
            y: Number(data.y) || 50,
            score: Number(data.score) || 0
        });

        this.render();
    },

    update(data) {
        if (this.players.has(data.id)) {
            const player = this.players.get(data.id);

            player.x = Number(data.x);
            player.y = Number(data.y);

            this.render();
        } else {
            this.create(data);
        }
    },

    remove(id) {
        this.players.delete(id);
        this.render();
    },

    render() {
        const container = document.getElementById("players");

        if (!container) return;

        container.innerHTML = "";

        this.players.forEach(player => {
            const element = document.createElement("div");

            element.className = "player";
            element.textContent = player.name;

            element.style.left = player.x + "%";
            element.style.top = player.y + "%";

            container.appendChild(element);
        });
    }
};

function updateRemotePlayer(data) {
    ReyPlayers.update(data);
}

function removeRemotePlayer(id) {
    ReyPlayers.remove(id);
}
