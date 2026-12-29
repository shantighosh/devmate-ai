
const { askGemini } = require("../services/gemini");

// FEATURE 1: Explain Code
async function explainCode(req, res) {
    try {
        const { code } = req.body;

        if (!code || typeof code !== "string" || !code.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter some code."
            });
        }

        const prompt = `
You are an experienced programming teacher.

Explain the following code in very simple language.

Your explanation must include:
1. Purpose of the code.
2. Explanation of important variables and functions.
3. Step-by-step working.
4. Expected output, if determinable.
5. Important programming concepts used.

Avoid unnecessarily complicated terminology.

CODE:
${code}
`;

        const explanation = await askGemini(prompt);

        return res.json({
            success: true,
            explanation
        });

    } catch (error) {
        console.error("Code explanation error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to explain code right now."
        });
    }
}


// FEATURE 2: Debug Code
async function debugCode(req, res) {
    try {
        const { code, language } = req.body;

        if (!code || typeof code !== "string" || !code.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter code to debug."
            });
        }

        const prompt = `
You are a senior software developer and debugging expert.

Analyze this ${language || "programming"} code.

YOUR TASKS:

1. Identify syntax errors.
2. Identify logical errors.
3. Identify possible runtime errors.
4. Explain why each error occurs.
5. Suggest corrected code.
6. Explain each correction.
7. If no clear errors exist, state that honestly.

RESPONSE FORMAT:

DEBUGGING SUMMARY:
Briefly describe the condition of the code.

ERRORS FOUND:
For every error, include:
- Error description.
- Severity: Critical, High, Medium or Low.
- Relevant code or line number, only when identifiable.
- Why the error occurs.

WHY THESE ERRORS OCCUR:
Explain the underlying reasons.

CORRECTED CODE:
Provide a corrected version in a code block when necessary.

EXPLANATION OF FIXES:
Explain the corrections in simple language.

ADDITIONAL SUGGESTIONS:
Mention any useful improvements.

IMPORTANT:
- Do not invent errors.
- Do not claim that you executed the code.
- Clearly distinguish confirmed issues from possible risks.
- Preserve the original functionality when correcting code.

CODE TO DEBUG:
${code}
`;

        const result = await askGemini(prompt);

        return res.json({
            success: true,
            debugResult: result
        });

    } catch (error) {
        console.error("Debug error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to debug code right now."
        });
    }
}


// FEATURE 3: ADVANCED AI CODE REVIEW
async function reviewCode(req, res) {
    try {
        const { code, language } = req.body;

        if (!code || typeof code !== "string" || !code.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter code for review."
            });
        }

        const prompt = `
You are a senior software engineer performing a professional
code review for a production software project.

Review the following ${language || "programming"} code carefully.

Your goal is to identify genuine problems and provide
actionable recommendations.

IMPORTANT REVIEW RULES:

1. Review only the code provided.
2. Do not assume that missing functionality exists.
3. Do not invent bugs or security vulnerabilities.
4. Do not claim that you executed or tested the code.
5. Distinguish confirmed issues from potential risks.
6. Do not mark normal coding choices as vulnerabilities
   without a clear technical reason.
7. Do not unnecessarily rewrite code that is already good.
8. Mention when a security issue requires additional
   application context to confirm.
9. Give specific evidence from the submitted code.
10. Use simple explanations that developers can understand.

ANALYSIS AREAS:

A. SECURITY ANALYSIS
- Hardcoded credentials and sensitive information.
- SQL injection risks.
- Unsafe input handling.
- Authentication and authorization weaknesses.
- Insecure data handling.
- Common security vulnerabilities relevant to the language.

B. CODE QUALITY
- Readability.
- Naming conventions.
- Code organization.
- Duplicate code.
- Maintainability.
- Unnecessary complexity.

C. PERFORMANCE ANALYSIS
- Inefficient loops or operations.
- Unnecessary calculations.
- Memory usage concerns.
- Avoidable repeated operations.
- Potential scalability problems.

D. BUG AND LOGIC ANALYSIS
- Logical mistakes.
- Missing input validation.
- Null or undefined handling.
- Boundary conditions.
- Exception handling.
- Possible runtime problems.

E. BEST PRACTICES
- Language-specific coding conventions.
- Reusability.
- Separation of responsibilities.
- Maintainable coding patterns.

SEVERITY CLASSIFICATION:

CRITICAL:
A confirmed issue that could cause severe security
compromise, data loss or major system failure.

HIGH:
A significant security, correctness or reliability problem.

MEDIUM:
A meaningful maintainability, performance or
correctness concern.

LOW:
A minor issue that should be improved.

INFORMATIONAL:
An optional recommendation or coding improvement.

Use severity levels carefully. Do not exaggerate.

RESPONSE FORMAT:

1. OVERALL CODE REVIEW
Give a short summary of the code quality.

2. CODE QUALITY SCORE
Give an estimated score from 0 to 100.
Explain briefly why you selected this score.
This is an AI assessment, not a measured benchmark.

3. STRENGTHS
List the positive aspects of the code.

4. ISSUES FOUND

For each issue, provide:

- Issue title.
- Category: Security, Performance, Quality or Bug.
- Severity: Critical, High, Medium, Low or Informational.
- Evidence from the submitted code.
- Explanation of the problem.
- Recommended solution.

If no genuine issue is identified, say so.

5. SECURITY ANALYSIS
Explain security concerns separately.
Clearly distinguish confirmed vulnerabilities from
potential risks that require more context.

6. PERFORMANCE ANALYSIS
Describe inefficient operations and possible improvements.
Do not invent performance problems.

7. IMPROVEMENT SUGGESTIONS
Provide practical recommendations in priority order.

8. IMPROVED CODE
Provide a complete improved version when meaningful.
Preserve the original intended functionality.
If a safe improvement cannot be determined,
explain what additional context is required.

9. FINAL REVIEW SUMMARY
Summarize:
- Most important issue.
- Recommended first improvement.
- Overall assessment.

CODE TO REVIEW:
${code}
`;

        const result = await askGemini(prompt);

        return res.json({
            success: true,
            reviewResult: result
        });

    } catch (error) {
        console.error("Code review error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to review code right now."
        });
    }
}


// FEATURE 4: Generate Test Cases
async function generateTestCases(req, res) {
    try {
        const { code, language } = req.body;

        if (!code || typeof code !== "string" || !code.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter code to generate test cases."
            });
        }

        const prompt = `
You are an experienced software tester and QA engineer.

Generate useful test cases for the following ${language || "programming"} code.

INCLUDE:

1. Normal test cases.
2. Boundary test cases.
3. Edge cases.
4. Invalid input cases.
5. Empty input cases, where relevant.
6. Exception scenarios, where relevant.

For each test case provide:

- Test case number.
- Test case description.
- Input.
- Expected output.
- Explanation.
- Priority: High, Medium or Low.

Also provide:

TEST SUMMARY:
Briefly describe what the test cases cover.

IMPORTANT:
- Do not claim that you executed the code.
- Do not invent expected outputs.
- If an expected output cannot be determined,
  clearly explain why.
- Make test cases relevant to the actual code.

CODE:
${code}
`;

        const result = await askGemini(prompt);

        return res.json({
            success: true,
            testCases: result
        });

    } catch (error) {
        console.error("Test case generation error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to generate test cases right now."
        });
    }
}


module.exports = {
    explainCode,
    debugCode,
    reviewCode,
    generateTestCases
};
