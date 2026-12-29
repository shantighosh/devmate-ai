
import { useState } from "react";
import { registerUser } from "../services/api";
import "./Auth.css";

function Register({ onShowLogin }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const data = await registerUser(name, email, password);
            setSuccess(data.message || "Account created successfully!");
            setName("");
            setEmail("");
            setPassword("");
        } catch (err) {
            setError(err.message || "Registration failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-wrapper">

                <div className="auth-brand-panel">
                    <div className="auth-logo">
                        <div className="auth-logo-icon">D</div>
                        DevMate AI
                    </div>

                    <div className="auth-brand-content">
                        <h1>Start your<br />
                            <span>developer journey.</span>
                        </h1>

                        <p>
                            Create your account and experience smarter coding
                            with AI-powered explanations, debugging and code reviews.
                        </p>

                        <div className="auth-feature">
                            <div className="auth-feature-item">
                                <span className="auth-feature-icon">✦</span>
                                Understand complex code
                            </div>

                            <div className="auth-feature-item">
                                <span className="auth-feature-icon">⌘</span>
                                Find and fix coding errors
                            </div>

                            <div className="auth-feature-item">
                                <span className="auth-feature-icon">✓</span>
                                Improve code quality
                            </div>
                        </div>
                    </div>

                    <div className="auth-brand-footer">
                        © 2026 DevMate AI · Built for developers
                    </div>
                </div>

                <div className="auth-form-panel">
                    <h2>Create Account</h2>
                    <p className="auth-subtitle">
                        Join DevMate AI and start coding smarter.
                    </p>

                    <form className="auth-form" onSubmit={handleRegister}>

                        <div className="auth-field">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label>Password</label>
                            <input
                                type="password"
                                placeholder="Create a password (min. 8 characters)"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                minLength={8}
                                required
                            />
                        </div>

                        {error && <div className="auth-error">{error}</div>}
                        {success && <div className="auth-success">{success}</div>}

                        <button
                            className="auth-submit"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Creating account..." : "Create Account →"}
                        </button>
                    </form>

                    <div className="auth-switch">
                        Already have an account?
                        <button type="button" onClick={onShowLogin}>
                            Sign In
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Register;
