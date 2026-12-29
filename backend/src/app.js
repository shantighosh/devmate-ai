
const express = require("express");
const cors = require("cors");

const reviewRoutes = require("./routes/reviewRoutes");
const authRoutes = require("./routes/authRoutes");
const historyRoutes = require("./routes/historyRoutes");
const chatRoutes = require("./routes/chatRoutes");
const app = express();

// Allow frontend to connect with backend
app.use(cors({
    origin: "http://localhost:5175"
}));

// Read JSON data from frontend
app.use(express.json());

// Test backend
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "DevMate AI backend is running"
    });
});

// Existing AI routes
app.use("/api/review", reviewRoutes);

// Existing authentication routes
app.use("/api/auth", authRoutes);

// New history routes
app.use("/api/history", historyRoutes);
app.use("/api/chat", chatRoutes);
module.exports = app;
