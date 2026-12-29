
const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/auth.middleware");

const {
    saveHistory,
    getHistory,
    deleteHistory
} = require("../controllers/historyController");

// Save AI analysis
router.post("/", verifyToken, saveHistory);

// Get logged-in user's history
router.get("/", verifyToken, getHistory);

// Delete a history record
router.delete("/:id", verifyToken, deleteHistory);

module.exports = router;
