
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// USER REGISTRATION
async function registerUser(req, res) {
    try {
        const { name, email, password } = req.body;

        // Check required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters."
            });
        }

        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();

        if (!cleanName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid name and email."
            });
        }

        // Check whether email already exists
        db.query(
            "SELECT id FROM users WHERE email = ?",
            [cleanEmail],
            async (error, results) => {
                if (error) {
                    console.error(error);
                    return res.status(500).json({
                        success: false,
                        message: "Database error."
                    });
                }

                if (results.length > 0) {
                    return res.status(409).json({
                        success: false,
                        message: "Email is already registered."
                    });
                }

                // Hash password
                const hashedPassword = await bcrypt.hash(password, 12);

                db.query(
                    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
                    [cleanName, cleanEmail, hashedPassword],
                    (insertError, result) => {
                        if (insertError) {
                            console.error(insertError);
                            return res.status(500).json({
                                success: false,
                                message: "Unable to create account."
                            });
                        }

                        return res.status(201).json({
                            success: true,
                            message: "Account created successfully.",
                            userId: result.insertId
                        });
                    }
                );
            }
        );

    } catch (error) {
        console.error("Registration error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Registration failed."
        });
    }
}


// USER LOGIN
async function loginUser(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        db.query(
            "SELECT id, name, email, password FROM users WHERE email = ?",
            [cleanEmail],
            async (error, results) => {
                if (error) {
                    console.error(error);
                    return res.status(500).json({
                        success: false,
                        message: "Database error."
                    });
                }

                if (results.length === 0) {
                    return res.status(401).json({
                        success: false,
                        message: "Invalid email or password."
                    });
                }

                const user = results[0];

                // Compare entered password with saved hash
                const passwordMatches = await bcrypt.compare(
                    password,
                    user.password
                );

                if (!passwordMatches) {
                    return res.status(401).json({
                        success: false,
                        message: "Invalid email or password."
                    });
                }

                // Create login token
                const token = jwt.sign(
                    { userId: user.id },
                    process.env.JWT_SECRET,
                    { expiresIn: "7d" }
                );

                return res.json({
                    success: true,
                    message: "Login successful.",
                    token,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email
                    }
                });
            }
        );

    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Login failed."
        });
    }
}

module.exports = {
    registerUser,
    loginUser
};
