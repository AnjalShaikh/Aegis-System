import Seo from "../components/common/Seo";
import { useState } from "react";
import { Link } from "react-router-dom";
import { login } from "../services/authApi";

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      const response = await login({
        email: formData.email,
        password: formData.password,
      });

      const storage = formData.remember ? localStorage : sessionStorage;
      storage.setItem("aegisAuthToken", response.token);
      storage.setItem("aegisAuthUser", JSON.stringify(response.user));

      setSuccessMessage("Login successful. You are now signed in.");
      setFormData({ email: "", password: "", remember: formData.remember });
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title="Login | Aegis Systems"
        description="Login to your Aegis Systems account."
        path="/login"
      />
      <section>
        <div className="container auth-wrap">
          <div className="auth-grid">
            <article className="auth-panel">
              <h2>Secure Access Portal</h2>
              <p>
                Access your Aegis Systems account to track requests, manage secure
                consultations, and view service updates.
              </p>
              <ul className="auth-feature-list">
                <li>Enterprise-grade login protection</li>
                <li>Identity-first access control</li>
                <li>Session and account activity visibility</li>
              </ul>
            </article>

            <article className="auth-card">
              <h2>Login</h2>
              <p className="lead auth-subtitle">
                Sign in to continue to your secure account dashboard.
              </p>
              <form onSubmit={handleSubmit}>
                <label htmlFor="loginEmail">Work Email</label>
                <input
                  id="loginEmail"
                  name="email"
                  type="email"
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />

                <label htmlFor="loginPassword">Password</label>
                <div className="password-field">
                  <input
                    id="loginPassword"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                  <button
                    type="button"
                    className="link-button"
                    onClick={() => setShowPassword((value) => !value)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <div className="auth-actions-row">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="remember"
                      checked={formData.remember}
                      onChange={handleInputChange}
                    />
                    <span>Remember me</span>
                  </label>
                  <a href="/contact" className="auth-inline-link">
                    Forgot password?
                  </a>
                </div>

                <button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Signing in..." : "Login"}
                </button>
                {errorMessage ? <p className="auth-error">{errorMessage}</p> : null}
                {successMessage ? (
                  <p className="auth-success">{successMessage}</p>
                ) : null}
              </form>
              <p className="auth-footer-text">
                New user? <Link to="/signup">Create an account</Link>
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

export default LoginPage;
