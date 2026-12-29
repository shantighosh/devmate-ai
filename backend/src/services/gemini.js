
const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

async function askGemini(prompt) {
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            console.log(`Gemini request: Attempt ${attempt}`);

            const response = await Promise.race([
                ai.models.generateContent({
                    model: "gemini-3.5-flash-lite",
                    contents: prompt
                }),

                new Promise((_, reject) =>
                    setTimeout(
                        () => reject(new Error("Gemini request timed out")),
                        30000
                    )
                )
            ]);

            return response.text;

        } catch (error) {
            console.error(`Gemini attempt ${attempt} failed:`, error.message);

            if (attempt === maxAttempts) {
                throw error;
            }

            // Wait 2 seconds before trying again
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    }
}

module.exports = { askGemini };
