const express = require("express");
const cors = require("cors");
const channelRoutes = require("./routes/channelRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
    res.json({
        message: "Servidor funcionando 🚀"
    });
});



app.use("/api/channels", channelRoutes);


module.exports = app;