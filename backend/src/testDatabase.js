
const db = require("./config/db");

db.query("SHOW TABLES", (error, results) => {
    if (error) {
        console.error("Database test failed:", error.message);
    } else {
        console.log("Database tables:");
        console.log(results);
    }

    db.end();
});
