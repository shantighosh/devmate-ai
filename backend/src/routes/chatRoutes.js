
const express = require("express");
const router = express.Router();

const { chatWithAI } = require("../controllers/chatController");
const authMiddleware = require("../middleware/auth.middleware");

// AI follow-up chat (logged-in users only)
router.post("/", authMiddleware, chatWithAI);

module.exports = router;
