const ReyNetwork = {
    socket: null,
    serverURL: "wss://YOUR-RENDER-SERVICE.onrender.com",

    connect() {
        if (this.socket &&
            this.socket.readyState === WebSocket.OPEN) {
            return;
        }

        this.socket = new WebSocket(this.serverURL);

        this.socket.onopen = () => {
            console.log("Terhubung ke server FB MOBILE");

            this.send({
                type: "join",
                name: ReyGame.nickname,
                room: ReyGame.roomCode
            });
        };

        this.socket.onmessage = (event) => {
            let data;

            try {
                data = JSON.parse(event.data);
            } catch (error) {
                console.error("Data server tidak valid");
                return;
            }

            this.handleMessage(data);
        };

        this.socket.onclose = () => {
            console.log("Koneksi server terputus");
        };

        this.socket.onerror = () => {
            console.log("Gagal menghubungkan server");
        };
    },

    send(data) {
        if (this.socket &&
            this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify(data));
        }
    },

    handleMessage(data) {
        switch (data.type) {
            case "joined":
                ReyGame.enterGame(data);
                break;

            case "move":
                updateRemotePlayer(data);
                break;

            case "playerJoined":
                console.log(data.name + " masuk room");
                break;

            case "playerLeft":
                removeRemotePlayer(data.id);
                break;

            case "error":
                showStatus(data.message);
                break;
        }
    },

    disconnect() {
        if (this.socket) {
            this.socket.close();
            this.socket = null;
        }
    }
};
