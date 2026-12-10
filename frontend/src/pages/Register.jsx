
import { Link, useNavigate } from "react-router-dom";
import { Store } from "lucide-react";

export default function Register() {
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        // Temporary frontend-only registration.
        // Real user registration will use the Django API later.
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

                <h1>Create your account</h1>
                <p>Start managing your business more efficiently.</p>

                <form className="stack-form" onSubmit={handleSubmit}>
                    <label>Full Name</label>
                    <input required placeholder="Enter your full name" />

                    <label>Email Address</label>
                    <input required type="email" placeholder="Enter your email" />

                    <label>Username</label>
                    <input required placeholder="Choose a username" />

                    <label>Password</label>
                    <input required type="password" minLength="8"
                        placeholder="Create a password" />

                    <button className="primary-button full-button" type="submit">
                        Create Account
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    );
}
