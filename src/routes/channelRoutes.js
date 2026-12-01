const express = require("express");

const router = express.Router();

const {
    createChannel,
    getChannels,
    getChannelById,
    updateChannel,
    deleteChannel
} = require("../controllers/channelsController");

// CREATE
router.post("/", createChannel);

// READ
router.get("/", getChannels);
router.get("/:id", getChannelById);

// UPDATE
router.put("/:id", updateChannel);

// DELETE
router.delete("/:id", deleteChannel);

module.exports = router;