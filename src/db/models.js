

const pool = require("./db");
const  createDefaults  = require("./models/createDefaults");

async function initDatabase() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            username VARCHAR(100) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS messages (
            id SERIAL PRIMARY KEY,
            content TEXT NOT NULL,
            sender_id int,
            channel_id int,
            type VARCHAR(20) NOT NULL DEFAULT 'text'
                CHECK (type IN ('text', 'file', 'image', 'video', 'audio')),
            file_url TEXT,
            file_name VARCHAR(255),
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP

        );
    `);//sender_id INT REFERENCES users(id),
    await pool.query(`
        CREATE TABLE IF NOT EXISTS channels (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) UNIQUE NOT NULL,
            type VARCHAR(20) NOT NULL DEFAULT 'text',
                CHECK (type IN ('text', 'voice'))
        );
    `);
    await pool.query(`
        CREATE TABLE IF NOT EXISTS role (
        id SERIAL PRIMARY KEY,
        name VARCHAR(50) NOT NULL
        );
    `);
    
    console.log("Base de datos inicializada");

    //await createDefaults();
}

module.exports = initDatabase;