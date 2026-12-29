
import { useState } from "react";
import { loginUser } from "../services/api";
import "./Auth.css";

function Login({ onLogin, onShowRegister }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await loginUser(email, password);

            localStorage.setItem("devmateUser", JSON.stringify(data.user));
            localStorage.setItem("devmateToken", data.token);

            onLogin(data.user);
        } catch (err) {
            setError(err.message);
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
                        <h1>
                            Code smarter.<br />
                            <span>Build better.</span>
                        </h1>

                        <p>
                            Your AI-powered coding companion. Understand code,
                            find bugs, improve quality and become a better developer.
                        </p>

                        <div className="auth-feature">
                            <div className="auth-feature-item">
                                <span className="auth-feature-icon">✦</span>
                                AI Code Explanation
                            </div>

                            <div className="auth-feature-item">
                                <span className="auth-feature-icon">⌘</span>
                                Intelligent Debugging
                            </div>

                            <div className="auth-feature-item">
                                <span className="auth-feature-icon">✓</span>
                                Automated Test Cases
                            </div>
                        </div>
                    </div>

                    <div className="auth-brand-footer">
                        © 2026 DevMate AI · Built for developers
                    </div>
                </div>

                <div className="auth-form-panel">
                    <h2>Welcome Back!</h2>
                    <p className="auth-subtitle">
                        Sign in to continue to your workspace.
                    </p>

                    <form className="auth-form" onSubmit={handleLogin}>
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
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {error && <div className="auth-error">{error}</div>}

                        <button
                            className="auth-submit"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign In →"}
                        </button>
                    </form>

                    <div className="auth-switch">
                        Don't have an account?
                        <button type="button" onClick={onShowRegister}>
                            Create Account
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Login;
