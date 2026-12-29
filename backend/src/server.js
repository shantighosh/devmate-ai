/*require("./config/db");
const app = require("./app");

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`DevMate AI server running on port ${PORT}`);
});*/


//require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });
require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });
require("./config/db");
const app = require("./app");

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`DevMate AI server running on port ${PORT}`);
    console.log("JWT_SECRET loaded:", Boolean(process.env.JWT_SECRET));
});
