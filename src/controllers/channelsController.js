const channelModel = require("../db/models");

// CREATE
const createChannel = async (req, res) => {
    try {
        const { name, type } = req.body;

        if (!name) {
            return res.status(400).json({
                error: "El nombre del canal es obligatorio"
            });
        }

        if (type && !["text", "voice"].includes(type)) {
            return res.status(400).json({
                error: "El tipo debe ser 'text' o 'voice'"
            });
        }

        const channel = await channelModel.createChannel({
            name,
            type
        });

        res.status(201).json(channel);

    } catch (error) {
        console.error("Error creando canal:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                error: "Ya existe un canal con ese nombre"
            });
        }

        res.status(500).json({
            error: "Error interno del servidor"
        });
    }
};


// READ - Todos
const getChannels = async (req, res) => {
    try {
        const channels = await channelModel.getChannels();

        res.status(200).json(channels);

    } catch (error) {
        console.error("Error obteniendo canales:", error);

        res.status(500).json({
            error: "Error interno del servidor"
        });
    }
};


// READ - Uno
const getChannelById = async (req, res) => {
    try {
        const { id } = req.params;

        const channel = await channelModel.getChannelById(id);

        if (!channel) {
            return res.status(404).json({
                error: "Canal no encontrado"
            });
        }

        res.status(200).json(channel);

    } catch (error) {
        console.error("Error obteniendo canal:", error);

        res.status(500).json({
            error: "Error interno del servidor"
        });
    }
};


// UPDATE
const updateChannel = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, type } = req.body;

        if (!name || !type) {
            return res.status(400).json({
                error: "name y type son obligatorios"
            });
        }

        if (!["text", "voice"].includes(type)) {
            return res.status(400).json({
                error: "El tipo debe ser 'text' o 'voice'"
            });
        }

        const channel = await channelModel.updateChannel(id, {
            name,
            type
        });

        if (!channel) {
            return res.status(404).json({
                error: "Canal no encontrado"
            });
        }

        res.status(200).json(channel);

    } catch (error) {
        console.error("Error actualizando canal:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                error: "Ya existe un canal con ese nombre"
            });
        }

        res.status(500).json({
            error: "Error interno del servidor"
        });
    }
};


// DELETE
const deleteChannel = async (req, res) => {
    try {
        const { id } = req.params;

        const channel = await channelModel.deleteChannel(id);

        if (!channel) {
            return res.status(404).json({
                error: "Canal no encontrado"
            });
        }

        res.status(200).json({
            message: "Canal eliminado correctamente",
            channel
        });

    } catch (error) {
        console.error("Error eliminando canal:", error);

        res.status(500).json({
            error: "Error interno del servidor"
        });
    }
};


module.exports = {
    createChannel,
    getChannels,
    getChannelById,
    updateChannel,
    deleteChannel
};