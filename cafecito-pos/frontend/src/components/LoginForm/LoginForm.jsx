import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Button from "../common/Button/Button";
import Input from "../common/Input/Input";
import ErrorMessage from "../common/ErrorMessage/ErrorMessage";
import "./LoginForm.css";

export default function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log("LOGIN SUBMIT");

    const normalizedIdentifier = identifier.trim();

    if (!normalizedIdentifier || !password.trim()) {
      setError("Email/username and password are required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const credentials = {
        password,
        ...(normalizedIdentifier.includes("@")
          ? { email: normalizedIdentifier }
          : { username: normalizedIdentifier }),
      };
      console.log("Credentials:", credentials);
      const result = await login(credentials);

      if (!result.success) {
        setError(result.error || "Invalid credentials");
        return;
      }

      navigate("/");
    } catch (error) {
      //console.error("Login error:", error);
      console.error("LOGIN ERROR");
      console.log("Status:", error.response?.status);
      console.log("Data:", error.response?.data);

      setError(error?.response?.data?.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="login-container">
      <div className="login-card">
        <header className="login-header">
          <h1>Log In</h1>
          <p>Access your Cafecito Feliz account</p>
        </header>

        <form
          className="login-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <Input
            id="identifier"
            label="Email or username"
            type="text"
            value={identifier}
            onChange={(event) =>
              setIdentifier(event.target.value)
            }
            placeholder="Enter your email or username"
            disabled={loading}
          />

          <Input
            id="password"
            label="Password"
            type="password"
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
            placeholder="Enter your password"
            disabled={loading}
          />

          {error && (
            <ErrorMessage>
              {error}
            </ErrorMessage>
          )}

          <Button
            type="submit"
            variant="primary"
            disabled={loading}
            className="btn-block"
          >
            {loading ? "Logging in..." : "Log In"}
          </Button>
        </form>

        <footer className="login-footer">
          <Link
            to="/"
            className="login-footer-link"
          >
            Return to home
          </Link>

          <Link
            to="/register"
            className="login-footer-link"
          >
            Create account
          </Link>
        </footer>
      </div>
    </section>
  );
}