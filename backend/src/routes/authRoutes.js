
const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

// User Registration API
router.post("/register", registerUser);

// User Login API
router.post("/login", loginUser);

module.exports = router;
