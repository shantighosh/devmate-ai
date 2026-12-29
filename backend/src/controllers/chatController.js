
const { askGemini } = require("../services/gemini");

async function chatWithAI(req, res) {
    try {
        const {
            message,
            code,
            language,
            previousResult,
            conversation
        } = req.body;

        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a message."
            });
        }

        const chatHistory = Array.isArray(conversation)
            ? conversation.slice(-10)
            : [];

        const formattedHistory = chatHistory
            .filter(item =>
                item &&
                ["user", "assistant"].includes(item.role) &&
                typeof item.content === "string"
            )
            .map(item => {
                const role = item.role === "user" ? "User" : "DevMate AI";
                return `${role}: ${item.content}`;
            })
            .join("\n\n");

        const prompt = `
You are DevMate AI, an intelligent programming assistant.

Help the user understand, debug, review and improve code.

Programming Language:
${language || "Not specified"}

Current Code:
${code || "No code provided."}

Previous AI Analysis:
${previousResult || "No previous analysis provided."}

Previous Conversation:
${formattedHistory || "No previous conversation."}

User's New Question:
${message}

Instructions:
1. Answer the latest question directly.
2. Explain concepts in simple language.
3. Use the supplied code and previous analysis as context.
4. Provide code examples when useful.
5. Preserve existing functionality when suggesting changes.
6. Never invent errors or claim code was executed.
7. Ask for clarification if necessary.

Respond as a helpful senior software developer.
`;

        const reply = await askGemini(prompt);

        return res.json({
            success: true,
            reply
        });

    } catch (error) {
        console.error("AI Chat error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to process your question right now."
        });
    }
}

module.exports = {
    chatWithAI
};
