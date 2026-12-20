const ReyControls = {
    speed: 2,
    x: 50,
    y: 50,

    move(direction) {
        if (!ReyGame.playing) return;

        if (direction === "up") this.y -= this.speed;
        if (direction === "down") this.y += this.speed;
        if (direction === "left") this.x -= this.speed;
        if (direction === "right") this.x += this.speed;

        this.x = Math.max(0, Math.min(100, this.x));
        this.y = Math.max(0, Math.min(100, this.y));

        ReyNetwork.send({
            type: "move",
            x: this.x,
            y: this.y
        });

        ReyPlayers.update({
            id: ReyGame.playerId,
            x: this.x,
            y: this.y
        });
    },

    init() {
        document.querySelectorAll("[data-move]").forEach(button => {
            button.addEventListener("click", () => {
                this.move(button.dataset.move);
            });
        });
    }
};
