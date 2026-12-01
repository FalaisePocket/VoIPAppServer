const pool = require("../db");

// CREATE
const createChannel = async ({ name, type = "text" }) => {
    const result = await pool.query(
        `
        INSERT INTO channels (name, type)
        VALUES ($1, $2)
        RETURNING id, name, type
        `,
        [name, type]
    );

    return result.rows[0];
};

// READ - Obtener todos
const getChannels = async () => {
    const result = await pool.query(
        `
        SELECT id, name, type
        FROM channels
        ORDER BY id ASC
        `
    );

    return result.rows;
};

// READ - Obtener uno
const getChannelById = async (id) => {
    const result = await pool.query(
        `
        SELECT id, name, type
        FROM channels
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0];
};

// UPDATE
const updateChannel = async (id, { name, type }) => {
    const result = await pool.query(
        `
        UPDATE channels
        SET name = $1,
            type = $2
        WHERE id = $3
        RETURNING id, name, type
        `,
        [name, type, id]
    );

    return result.rows[0];
};

// DELETE
const deleteChannel = async (id) => {
    const result = await pool.query(
        `
        DELETE FROM channels
        WHERE id = $1
        RETURNING id, name, type
        `,
        [id]
    );

    return result.rows[0];
};

module.exports = {
    createChannel,
    getChannels,
    getChannelById,
    updateChannel,
    deleteChannel
};