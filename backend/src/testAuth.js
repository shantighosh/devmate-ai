const axios = require("axios");

async function testLogin() {
    try {
        const response = await axios.post(
            "http://localhost:5000/api/auth/login",
            {
                email: "testuser@example.com",
                password: "TestPassword123"
            }
        );

        console.log("LOGIN RESULT:");
        console.log("Success:", response.data.success);
        console.log("Message:", response.data.message);
        console.log("User:", response.data.user);
        console.log("Token generated:", Boolean(response.data.token));

    } catch (error) {
        console.log(
            "Login failed:",
            error.response?.data || error.message
        );
    }
}

testLogin();