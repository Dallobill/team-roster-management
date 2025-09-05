const express = require("express");
const router = express.Router();
const db = require("../db");

// CREATE - Add a new player
router.post("/", (req, res) => {
    const { name, position, jerseyNumber, contactInfo } = req.body;

    const sql = `INSERT INTO players (name, position, jerseyNumber, contactInfo) VALUES (?, ?, ?, ?)`;
    db.run(sql, [name, position, jerseyNumber, contactInfo], function (err) {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        // Return the new player's ID
        res.json({ id: this.lastID });
    });
});

// READ - Get all players
router.get("/", (req, res) => {
    const sql = `SELECT * FROM players`;
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({error: err.message});
            return;
        }
        res.json(rows);
    });
});

// Update - Edit a player by ID
router.put("/:id", (req, res) => {
    const { name, position, jerseyNumber, contactInfo } = req.body;
    const { id } = req.params;

    const sql = `
    UPDATE players
    SET name = ?, position = ?, jerseyNumber = ?, contactInfo = ?
    WHERE id = ?
    `;
    db.run(sql, [name, position, jerseyNumber, contactInfo, id], function (err) {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({ updateID: id });
    });
});

// DELETE - Remove a player by ID
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    const sql = `DELETE FROM players WHERE id = ?`;
    db.run(sql, id, function (err) {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({ deletedID: id });
    });
});

module.exports = router;