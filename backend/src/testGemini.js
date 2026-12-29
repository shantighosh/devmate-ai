
const { askGemini } = require("./services/gemini");

async function testGemini() {
    try {
        const answer = await askGemini(
            "Explain JavaScript in two simple sentences."
        );

        console.log("Gemini response:");
        console.log(answer);

    } catch (error) {
        console.error("Gemini error:", error.message);
    }
}

testGemini();
