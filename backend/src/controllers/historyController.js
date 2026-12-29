
const db = require("../config/db");

// SAVE AI ANALYSIS TO HISTORY
function saveHistory(req, res) {
    const { action_type, language, code, ai_result } = req.body;

    if (!action_type || !code || !ai_result) {
        return res.status(400).json({
            success: false,
            message: "Action type, code and AI result are required."
        });
    }

    const userId = req.userId;

    const sql = `
        INSERT INTO review_history
        (user_id, action_type, language, code, ai_result)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [userId, action_type, language || null, code, ai_result],
        (error, result) => {
            if (error) {
                console.error("Save history error:", error);

                return res.status(500).json({
                    success: false,
                    message: "Unable to save history."
                });
            }

            return res.status(201).json({
                success: true,
                message: "Analysis saved to history.",
                historyId: result.insertId
            });
        }
    );
}


// GET LOGGED-IN USER'S HISTORY
function getHistory(req, res) {
    const userId = req.userId;

    const sql = `
        SELECT id, action_type, language, code, ai_result, created_at
        FROM review_history
        WHERE user_id = ?
        ORDER BY created_at DESC
    `;

    db.query(sql, [userId], (error, results) => {
        if (error) {
            console.error("Get history error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch history."
            });
        }

        return res.json({
            success: true,
            history: results
        });
    });
}


// DELETE ONE HISTORY RECORD
function deleteHistory(req, res) {
    const userId = req.userId;
    const historyId = req.params.id;

    db.query(
        "DELETE FROM review_history WHERE id = ? AND user_id = ?",
        [historyId, userId],
        (error, result) => {
            if (error) {
                console.error("Delete history error:", error);

                return res.status(500).json({
                    success: false,
                    message: "Unable to delete history."
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "History record not found."
                });
            }

            return res.json({
                success: true,
                message: "History deleted successfully."
            });
        }
    );
}


module.exports = {
    saveHistory,
    getHistory,
    deleteHistory
};
