const pool = require("../db");

// CREATE
const createMessage = async ({ content, sender_id }) => {
    const result = await pool.query(
        `
        INSERT INTO messages (content, sender_id)
        VALUES ($1, $2)
        RETURNING id, content, sender_id, timestamp
        `,
        [content, sender_id]
    );

    return result.rows[0];
};


// READ - Obtener todos los mensajes
const getMessages = async () => {
    const result = await pool.query(
        `
        SELECT id, content, sender_id, timestamp
        FROM messages
        ORDER BY timestamp ASC
        `
    );

    return result.rows;
};


// READ - Obtener un mensaje por ID
const getMessageById = async (id) => {
    const result = await pool.query(
        `
        SELECT id, content, sender_id, timestamp
        FROM messages
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0] || null;
};


// UPDATE
const updateMessage = async (id, { content }) => {
    const result = await pool.query(
        `
        UPDATE messages
        SET content = $1
        WHERE id = $2
        RETURNING id, content, sender_id, timestamp
        `,
        [content, id]
    );

    return result.rows[0] || null;
};


// DELETE
const deleteMessage = async (id) => {
    const result = await pool.query(
        `
        DELETE FROM messages
        WHERE id = $1
        RETURNING id, content, sender_id, timestamp
        `,
        [id]
    );

    return result.rows[0] || null;
};


module.exports = {
    createMessage,
    getMessages,
    getMessageById,
    updateMessage,
    deleteMessage
};