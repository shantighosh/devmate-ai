
const API_URL = "http://localhost:5000";

// 1. Check whether backend is running
export const checkBackend = async () => {
    try {
        const response = await fetch(`${API_URL}/api/health`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error("Backend health check failed");
        }

        return data;
    } catch (error) {
        console.error("Backend connection failed:", error);
        throw error;
    }
};

// 2. Send code to Gemini through backend
export const explainCode = async (code) => {
    const response = await fetch(`${API_URL}/api/review/explain`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ code })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
};

// 3. Send code for debugging
export const debugCode = async (code, language) => {
    const response = await fetch(`${API_URL}/api/review/debug`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ code, language })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to debug code");
    }

    return data;
};

// 4. Send code for AI Code Review
export const reviewCode = async (code, language) => {
    const response = await fetch(`${API_URL}/api/review/review`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ code, language })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to review code");
    }

    return data;
};

// 5. Generate AI Test Cases
export const generateTestCases = async (code, language) => {
    const response = await fetch(`${API_URL}/api/review/test-cases`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ code, language })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to generate test cases");
    }

    return data;
};
// 6. User Registration
export const registerUser = async (name, email, password) => {
    const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Registration failed");
    }

    return data;
};

// 7. User Login
export const loginUser = async (email, password) => {
    const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Login failed");
    }

    return data;
};

// 8. Save AI analysis to Review History
export const saveHistory = async (actionType, language, code, aiResult) => {
    const token = localStorage.getItem("devmateToken");

    const response = await fetch(`${API_URL}/api/history`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            action_type: actionType,
            language,
            code,
            ai_result: typeof aiResult === "string"
                ? aiResult
                : JSON.stringify(aiResult)
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to save history");
    }

    return data;
};

// 9. Get logged-in user's Review History
export const getHistory = async () => {
    const token = localStorage.getItem("devmateToken");

    const response = await fetch(`${API_URL}/api/history`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to fetch history");
    }

    return data;
};

// 10. Delete a Review History record
export const deleteHistory = async (historyId) => {
    const token = localStorage.getItem("devmateToken");

    const response = await fetch(`${API_URL}/api/history/${historyId}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to delete history");
    }

    return data;
};

export const chatWithAI = async (chatData) => {
    const token = localStorage.getItem("devmateToken");

    const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(chatData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Chat request failed");
    }

    return data;
};
