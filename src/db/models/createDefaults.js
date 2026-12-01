const pool = require("../db");

const createDefaults = async () => {
    await pool.query(`
        INSERT INTO role (name)
        VALUES ('admin'), ('moderator')
        ON CONFLICT DO NOTHING;
    `);
    await pool.query(`
        INSERT INTO channels (name, type)
        VALUES ('general', 'text')
        ON CONFLICT DO NOTHING;
    `);


}

module.exports = createDefaults;