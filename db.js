// Import sqlite3 library
const sqlite3 = require("sqlite3").verbose();

//Create or open a SQLite database file named 'team.db'
const db = new sqlite3.Database("./team.db", (err) => {
    if (err) {
        console.error("Error opening database:", err.message);
    } else {
        console.log("Connected to SQLite database");
    }
});

//Create a player table if it doesn't exist already
db.serialize(() => {
    db.run(`
    CREATE TABLE IF NOT EXISTS players (
        id INTEGER PRIMARY KEY AUTOINCREMENT,   -- Unique ID for each player
        name TEXT NOT NULL,                     -- Player full name
        position TEXT NOT NULL,                 -- Position (e.g, Guard, Forward)
        JerseyNumber INTEGER NOT NULL,          -- Jersey number 
        contactInfo TEXT                        -- Phone/email
    )
  `);
});

// Export the database connection so other files can use it
module.exports = db;