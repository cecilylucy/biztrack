
import { Link, useNavigate } from "react-router-dom";
import { Store } from "lucide-react";

export default function Login() {
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        // Temporary frontend-only login.
        // We will replace this with Django authentication later.
        localStorage.setItem("biztrack_demo_login", "true");
        navigate("/dashboard");
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-brand">
                    <div className="brand-icon"><Store /></div>
                    <h2>BizTrack</h2>
                </div>

                <h1>Welcome back</h1>
                <p>Sign in to manage your business.</p>

                <form className="stack-form" onSubmit={handleSubmit}>
                    <label>Email or Username</label>
                    <input required placeholder="Enter your email or username" />

                    <label>Password</label>
                    <input required type="password" placeholder="Enter your password" />

                    <div className="auth-options">
                        <label className="checkbox-label">
                            <input type="checkbox" /> Remember me
                        </label>
                        <span className="muted-text">Forgot password?</span>
                    </div>

                    <button className="primary-button full-button" type="submit">
                        Sign In
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/register">Create account</Link>
                </p>
            </div>
        </div>
    );
}
