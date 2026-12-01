require("dotenv").config();
const pool = require("./db/db");
const http = require("http");
const { Server } = require("socket.io");
const app = require("./app");
const initializeSocket = require("./sockets/chat.socket");
const initDatabase = require("./db/models");

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173"
    }
});

initializeSocket(io);
//Database connection and initialization
pool.connect()
    .then(() => {
        console.log("Conectado a PostgreSQL");
    })
    .catch(err => {
        console.error("Error de conexión:", err);
    });
initDatabase()

//port listening
server.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});