
/*const express = require("express");

const router = express.Router();

const {
    explainCode,
    debugCode
} = require("../controllers/reviewController");

// Explain Code API
router.post("/explain", explainCode);

// Debug Code API
router.post("/debug", debugCode);

module.exports = router;*/

const express = require("express");

const router = express.Router();

const {
    explainCode,
    debugCode,
    reviewCode,
    generateTestCases
} = require("../controllers/reviewController");
// Explain Code API
router.post("/explain", explainCode);

// Debug Code API
router.post("/debug", debugCode);

// AI Code Review API
router.post("/review", reviewCode);
// Generate Test Cases API// Generate Test Cases API
router.post("/test-cases", generateTestCases);

module.exports = router;

