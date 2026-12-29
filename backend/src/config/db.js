
const mysql = require("mysql2");
require("dotenv").config();

// Create MySQL connection

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 3306,
    ssl: false,
    enableKeepAlive: true,
    allowPublicKeyRetrieval: true
});


// Connect to MySQL
db.connect((error) => {
    if (error) {
        console.error("MySQL connection failed:", error.message);
        return;
    }

    console.log("DevMate AI connected to MySQL successfully!");
});

module.exports = db;
