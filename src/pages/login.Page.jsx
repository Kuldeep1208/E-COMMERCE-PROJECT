import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    // Simulate login — navigate to home
    navigate("/Home");
  };

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">🛒 Lumina Tech</div>
        <h1>Welcome Back</h1>
        <p>Log in to access your account.</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="john@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <div className="form-extras">
            <label className="remember-label">
              <input
                type="checkbox"
                checked={form.remember}
                onChange={(e) => setForm({ ...form, remember: e.target.checked })}
              />
              Remember me
            </label>
            <Link to="#" className="forgot-link">Forgot password?</Link>
          </div>

          <button type="submit" className="login-btn">Log In</button>
        </form>

        <div className="auth-links">
          Don't have an account?&nbsp;
          <Link to="/Register">Sign up here</Link>
        </div>
      </div>
    </main>
  );
}
