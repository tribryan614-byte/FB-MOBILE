const ReyArena = {
    init() {
        const arena = document.getElementById("arena");

        if (!arena) return;

        arena.style.position = "relative";
        arena.style.overflow = "hidden";
    },

    update() {
        ReyPlayers.render();
    }
};
