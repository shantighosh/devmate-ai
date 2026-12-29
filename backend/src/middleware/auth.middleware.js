
const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
    try {
        // Get token from request header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. Please login first."
            });
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        // Verify token using the same secret as login
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Attach logged-in user's ID to request
        req.userId = decoded.userId;

        // Continue to the requested route
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token. Please login again."
        });
    }
}

module.exports = verifyToken;
