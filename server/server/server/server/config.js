
const CONFIG = {
    APP_NAME: "REY GAME ONLINE",

    VERSION: "1.0.0",

    PORT: process.env.PORT || 3000,

    MAX_PLAYERS_PER_ROOM: 4,

    MIN_PLAYERS_TO_START: 2,

    MAX_NICKNAME_LENGTH: 16,

    MAX_ROOM_CODE_LENGTH: 20,

    ARENA: {
        WIDTH: 100,
        HEIGHT: 100
    },

    GAME: {
        STARTING_SCORE: 0,
        DEFAULT_PLAYER_X: 50,
        DEFAULT_PLAYER_Y: 50
    },

    SERVER: {
        HEARTBEAT_INTERVAL: 30000,
        MAX_MESSAGE_SIZE: 4096
    }
};

module.exports = CONFIG;
