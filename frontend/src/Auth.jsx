
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import API from "./api";
import { GoogleLogin } from "@react-oauth/google";

function Auth({ onSuccess, onBack }) {
  const [isLogin, setIsLogin] = useState(true);
  const [forgotPassword, setForgotPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("jobseeker");

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
const handleGoogleSuccess = async (credentialResponse) => {
  setError("");
  setMessage("");
  setLoading(true);

  try {
    const response = await API.post("/auth/google", {
      credential: credentialResponse.credential,
    });

    const data = response.data;

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    onSuccess?.(data.user);
  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Google login failed. Please try again."
    );
  } finally {
    setLoading(false);
  }
};
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const endpoint = isLogin ? "/auth/login" : "/auth/register";

      const payload = isLogin
        ? { email, password }
        : { name, email, password, role };

      const response = await API.post(endpoint, payload);
      const data = response.data;

      if (data.token) {
        localStorage.setItem("token", data.token);

        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
        }

        onSuccess?.(data.user);
      } else if (!isLogin) {
        setMessage("Registration successful! Please log in.");
        setIsLogin(true);
        setPassword("");
        setShowPassword(false);
      } else {
        setError("Login response did not contain an authentication token.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await API.post("/auth/forgot-password", {
        email,
      });

      setMessage(
        response.data.message ||
        "If an account exists, a reset link will be sent."
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to send reset link. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <button
          onClick={onBack}
          style={styles.back}
          type="button"
        >
          ← Back to Home
        </button>

        <div style={styles.logo}>HireHub</div>

        <h1 style={styles.heading}>
          {forgotPassword
            ? "Forgot Password?"
            : isLogin
            ? "Welcome Back!"
            : "Create Your Account"}
        </h1>

        <p style={styles.subtitle}>
          {forgotPassword
            ? "Enter your registered email to receive a password reset link."
            : isLogin
            ? "Log in to continue your career journey."
            : "Join HireHub and discover new opportunities."}
        </p>

        {forgotPassword ? (
          <form onSubmit={handleForgotPassword}>
            <label style={styles.label}>Email Address</label>

            <input
              style={styles.input}
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {error && <p style={styles.error}>{error}</p>}
            {message && <p style={styles.success}>{message}</p>}

            <button
              type="submit"
              style={styles.submit}
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            <button
              type="button"
              style={styles.switchButton}
              onClick={() => {
                setForgotPassword(false);
                setError("");
                setMessage("");
              }}
            >
              ← Back to Login
            </button>
          </form>
        ) : (
          <>
            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <>
                  <label style={styles.label}>Full Name</label>

                  <input
                    style={styles.input}
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </>
              )}

              <label style={styles.label}>Email Address</label>

              <input
                style={styles.input}
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label style={styles.label}>Password</label>

              <div style={styles.passwordWrapper}>
                <input
                  style={styles.passwordInput}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />

                <button
                  type="button"
                  style={styles.eyeButton}
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <Eye size={20} />
                  ) : (
                    <EyeOff size={20} />
                  )}
                </button>
              </div>

              {isLogin && (
                <div style={styles.forgotContainer}>
                  <button
                    type="button"
                    style={styles.forgotButton}
                    onClick={() => {
                      setForgotPassword(true);
                      setError("");
                      setMessage("");
                    }}
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              {!isLogin && (
                <>
                  <label style={styles.label}>I want to join as</label>

                  <select
                    style={styles.input}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="jobseeker">Job Seeker</option>
                    <option value="employer">Employer</option>
                  </select>
                </>
              )}

              {error && <p style={styles.error}>{error}</p>}
              {message && <p style={styles.success}>{message}</p>}

              <button
                type="submit"
                style={styles.submit}
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : isLogin
                  ? "Log In"
                  : "Create Account"}
              </button>
            </form>
<div style={{ marginTop: "20px", textAlign: "center" }}>
  <p style={{ color: "#777", marginBottom: "15px" }}>
    Or continue with
  </p>

  <div style={{ display: "flex", justifyContent: "center" }}>
    <GoogleLogin
      onSuccess={handleGoogleSuccess}
      onError={() => setError("Google login was unsuccessful.")}
      theme="outline"
      size="large"
      text="continue_with"
      shape="rectangular"
      width="320"
    />
  </div>
</div>
            <p style={styles.switchText}>
              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                style={styles.switchButton}
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                  setMessage("");
                  setPassword("");
                  setShowPassword(false);
                }}
              >
                {isLogin ? "Sign Up" : "Log In"}
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f7f7ff",
    padding: "24px",
    boxSizing: "border-box",
  },
  card: {
    width: "100%",
    maxWidth: "440px",
    background: "#ffffff",
    padding: "36px",
    borderRadius: "18px",
    boxShadow: "0 10px 40px rgba(30, 30, 70, 0.08)",
    boxSizing: "border-box",
  },
  back: {
    border: "none",
    background: "transparent",
    color: "#666",
    cursor: "pointer",
    fontSize: "14px",
    marginBottom: "24px",
  },
  logo: {
    color: "#6c5ce7",
    fontSize: "28px",
    fontWeight: "800",
    marginBottom: "20px",
  },
  heading: {
    color: "#192238",
    fontSize: "28px",
    marginBottom: "8px",
  },
  subtitle: {
    color: "#777",
    marginBottom: "28px",
    lineHeight: "1.6",
  },
  label: {
    display: "block",
    color: "#333",
    fontWeight: "600",
    fontSize: "14px",
    marginBottom: "8px",
    marginTop: "16px",
  },
  input: {
    width: "100%",
    padding: "13px",
    border: "1px solid #ddd",
    borderRadius: "9px",
    fontSize: "15px",
    boxSizing: "border-box",
    outlineColor: "#6c5ce7",
  },
  passwordWrapper: {
    position: "relative",
    width: "100%",
  },
  passwordInput: {
    width: "100%",
    padding: "13px 45px 13px 13px",
    border: "1px solid #ddd",
    borderRadius: "9px",
    fontSize: "15px",
    boxSizing: "border-box",
    outlineColor: "#6c5ce7",
  },
  eyeButton: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    border: "none",
    background: "transparent",
    color: "#777",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "4px",
  },
  forgotContainer: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "12px",
  },
  forgotButton: {
    border: "none",
    background: "transparent",
    color: "#6c5ce7",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "14px",
  },
  submit: {
    width: "100%",
    padding: "14px",
    marginTop: "24px",
    border: "none",
    borderRadius: "9px",
    background: "#6c5ce7",
    color: "white",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
  },
  switchText: {
    textAlign: "center",
    color: "#777",
    marginTop: "24px",
    fontSize: "14px",
  },
  switchButton: {
    border: "none",
    background: "transparent",
    color: "#6c5ce7",
    fontWeight: "700",
    cursor: "pointer",
    marginLeft: "6px",
    marginTop: "16px",
  },
  error: {
    color: "#d93025",
    fontSize: "14px",
    marginTop: "14px",
  },
  success: {
    color: "#188038",
    fontSize: "14px",
    marginTop: "14px",
  },
};

export default Auth;
