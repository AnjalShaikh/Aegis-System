import Seo from "../components/common/Seo";
import { useState } from "react";
import { Link } from "react-router-dom";
import { signup } from "../services/authApi";

function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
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

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await signup({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });

      localStorage.setItem("aegisAuthToken", response.token);
      localStorage.setItem("aegisAuthUser", JSON.stringify(response.user));

      setSuccessMessage("Signup successful. Your account has been created.");
      setFormData({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        terms: false,
      });
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title="Signup | Aegis Systems"
        description="Create your Aegis Systems account."
        path="/signup"
      />
      <section>
        <div className="container auth-wrap">
          <div className="auth-grid">
            <article className="auth-panel">
              <h2>Build Your Security Workspace</h2>
              <p>
                Register your account to collaborate with our consultants and
                receive guided cybersecurity support.
              </p>
              <ul className="auth-feature-list">
                <li>Faster engagement onboarding</li>
                <li>Structured service communication</li>
                <li>Secure access to account workflows</li>
              </ul>
            </article>

            <article className="auth-card">
              <h2>Signup</h2>
              <p className="lead auth-subtitle">
                Create a new account to access Aegis Systems services.
              </p>
              <form onSubmit={handleSubmit}>
                <label htmlFor="signupName">Full Name</label>
                <input
                  id="signupName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />

                <label htmlFor="signupEmail">Work Email</label>
                <input
                  id="signupEmail"
                  name="email"
                  type="email"
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />

                <label htmlFor="signupPassword">Password</label>
                <div className="password-field">
                  <input
                    id="signupPassword"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 8 characters"
                    minLength={8}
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

                <label htmlFor="signupConfirmPassword">Confirm Password</label>
                <div className="password-field">
                  <input
                    id="signupConfirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    minLength={8}
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required
                  />
                  <button
                    type="button"
                    className="link-button"
                    onClick={() => setShowConfirmPassword((value) => !value)}
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleInputChange}
                    required
                  />
                  <span>I agree to the terms and privacy policy.</span>
                </label>

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? <span className="submit-spinner"></span> : "Create Account"}
                </button>
                {errorMessage ? <p className="auth-error">{errorMessage}</p> : null}
                {successMessage ? (
                  <p className="auth-success">{successMessage}</p>
                ) : null}
              </form>
              <p className="auth-footer-text">
                Already have an account? <Link to="/login">Login</Link>
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

export default SignupPage;
