const { createMessage } = require("../db/crud/messages");

function initializeSocket(io) {

    io.on("connection", (socket) => {

        console.log(`Cliente conectado: ${socket.id}`);
        
        socket.on("is-writing", (data) => {

            io.emit("is-writing", data);
        });
        socket.on("stop-writing", (data) => {
            io.emit("stop-writing", data);
        });


        socket.on("change-status", (data) => {
            io.emit("change-status", data);
        });

        

        socket.on("send-message", async (data) => {
            console.log(`Mensaje recibido de ${socket.id}: ${data}`);
            
            try {
                ///aquí agrego el createMessage
                const message = await createMessage(data);
                // Solo se emite si se guardó correctamente
                io.emit("new-message", message);

            } catch (error) {
                console.error("Error guardando mensaje:", error);
            }
        });

        socket.on("disconnect", () => {
            console.log(`Cliente desconectado: ${socket.id}`);
        });

    });

}

module.exports = initializeSocket;