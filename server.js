// Import required libraries 
const express = require("express");
const app = express();
const PORT = 5001; // Different port from your workout log

// Middleware: parse JSON bodies
app.use(express.json());

// Import players routes
const playersRoutes = require("./routes/players");

// Use the players routes under "/api/players"
app.use("/api/players", playersRoutes);

//Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});