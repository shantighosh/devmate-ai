
const axios = require("axios");

async function testReview() {
    try {
        const response = await axios.post(
            "http://localhost:5000/api/review/explain",
            {
                code: `
                a = 10
                b = 20
                print(a + b)
                `
            }
        );

        console.log("AI Explanation:");
        console.log(response.data.explanation);

    } catch (error) {
        console.log("Error:", error.response?.data || error.message);
    }
}

testReview();
