
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await login(email, password);
            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message || "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-brand-panel">
                <div className="auth-brand">
                    <div className="brand-icon">S</div>
                    <span>SpendWise</span>
                </div>

                <div className="auth-brand-content">
                    <span className="auth-eyebrow">SMARTER MONEY MANAGEMENT</span>
                    <h1>Take control of your finances.</h1>
                    <p>
                        Track expenses, manage budgets and understand
                        your spending — all in one place.
                    </p>
                </div>

                <div className="auth-brand-footer">
                    Spend smarter. Live better.
                </div>
            </div>

            <div className="auth-form-panel">
                <div className="auth-card">

                    <span className="auth-mobile-brand">SPENDWISE</span>

                    <h2>Welcome back</h2>
                    <p className="auth-description">
                        Sign in to continue to your account.
                    </p>

                    <form onSubmit={handleSubmit}>

                        <label htmlFor="login-email">Email address</label>
                        <input
                            id="login-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            autoComplete="email"
                            required
                        />

                        <label htmlFor="login-password">Password</label>
                        <input
                            id="login-password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            required
                        />

                        {error && (
                            <p className="auth-error" role="alert">
                                {error}
                            </p>
                        )}

                        <button
                            className="auth-submit-button"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign in"}
                        </button>

                    </form>

                    <p className="auth-switch">
                        Don't have an account?
                        <Link to="/register"> Create account</Link>
                    </p>

                </div>
            </div>

        </div>
    );
}

export default Login;
