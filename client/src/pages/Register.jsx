
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await register(name, email, password);
            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message || "Registration failed"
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
                    <span className="auth-eyebrow">YOUR FINANCIAL JOURNEY STARTS HERE</span>
                    <h1>Make every rupee count.</h1>
                    <p>
                        Build better spending habits, set meaningful
                        budgets and get a clearer picture of your finances.
                    </p>
                </div>

                <div className="auth-brand-footer">
                    Spend smarter. Live better.
                </div>
            </div>

            <div className="auth-form-panel">
                <div className="auth-card">

                    <span className="auth-mobile-brand">SPENDWISE</span>

                    <h2>Create your account</h2>
                    <p className="auth-description">
                        Get started with your personal finance dashboard.
                    </p>

                    <form onSubmit={handleSubmit}>

                        <label htmlFor="register-name">Full name</label>
                        <input
                            id="register-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            minLength={2}
                            maxLength={50}
                            autoComplete="name"
                            required
                        />

                        <label htmlFor="register-email">Email address</label>
                        <input
                            id="register-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            maxLength={254}
                            autoComplete="email"
                            required
                        />

                        <label htmlFor="register-password">Password</label>
                        <input
                            id="register-password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="At least 8 characters"
                            minLength={8}
                            maxLength={72}
                            autoComplete="new-password"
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
                            {loading ? "Creating account..." : "Create account"}
                        </button>

                    </form>

                    <p className="auth-switch">
                        Already have an account?
                        <Link to="/login"> Sign in</Link>
                    </p>

                </div>
            </div>

        </div>
    );
}
