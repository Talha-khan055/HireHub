
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import API from "./api";

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post(
        `/auth/reset-password/${token}`,
        { password }
      );

      setMessage(
        response.data.message || "Password reset successful!"
      );

      setTimeout(() => {
        navigate("/");
      }, 2500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to reset password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>HireHub</div>

        <h1 style={styles.heading}>Reset Your Password</h1>

        <p style={styles.subtitle}>
          Enter your new password below.
        </p>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>New Password</label>

          <div style={styles.passwordWrapper}>
            <input
              style={styles.passwordInput}
              type={showPassword ? "text" : "password"}
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />

            <button
              type="button"
              style={styles.eyeButton}
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <label style={styles.label}>Confirm New Password</label>

          <div style={styles.passwordWrapper}>
            <input
              style={styles.passwordInput}
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              minLength={8}
              required
            />

            <button
              type="button"
              style={styles.eyeButton}
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
            >
              {showConfirmPassword ? (
                <Eye size={20} />
              ) : (
                <EyeOff size={20} />
              )}
            </button>
          </div>

          {error && <p style={styles.error}>{error}</p>}
          {message && <p style={styles.success}>{message}</p>}

          <button
            type="submit"
            style={styles.submit}
            disabled={loading}
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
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
    background: "#fff",
    padding: "36px",
    borderRadius: "18px",
    boxShadow: "0 10px 40px rgba(30, 30, 70, 0.08)",
    boxSizing: "border-box",
  },
  logo: {
    color: "#6c5ce7",
    fontSize: "28px",
    fontWeight: "800",
    marginBottom: "20px",
  },
  heading: {
    color: "#192238",
    fontSize: "26px",
    marginBottom: "8px",
  },
  subtitle: {
    color: "#777",
    marginBottom: "24px",
  },
  label: {
    display: "block",
    color: "#333",
    fontWeight: "600",
    fontSize: "14px",
    marginBottom: "8px",
    marginTop: "16px",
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

export default ResetPassword;
