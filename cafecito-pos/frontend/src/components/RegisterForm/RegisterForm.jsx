import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { checkEmail } from "../../services/auth";
import Loading from "../common/Loading/Loading";
import Button from "../common/Button/Button";
import ErrorMessage from "../common/ErrorMessage/ErrorMessage";
import Input from "../common/Input/Input";
import "./RegisterForm.css";

export default function RegisterForm() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  const [emailCheck, setEmailCheck] = useState({status: "idle", message: "",});

  const [submitting, setSubmitting] = useState(false);

  const emailCheckRef = useRef(0);

  // VALIDATIONS
  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const hasPasswordPolicy = (value) =>
    /\d/.test(value) && /[a-zA-Z]/.test(value);

  const validateForm = () => {
    const newErrors = {};

    if (!username.trim()) {
      newErrors.username = "Username is required";
    } else if (username.trim().length < 2) {
      newErrors.username =
        "Username must contain at least 2 characters";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(email)) {
      newErrors.email = "Invalid email";
    } else if (emailCheck.status === "taken") {
      newErrors.email = "Email already registered";
    } else if (emailCheck.status === "checking") {
      newErrors.email =
        "Waiting for email validation...";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (
      password.length < 6 ||
      !hasPasswordPolicy(password)
    ) {
      newErrors.password =
        "Password must contain at least 6 characters, one letter and one number";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // EMAIL CHECK
  const runEmailAvailabilityCheck = async (
    value,
    inputEl
  ) => {
    const currentCheck = ++emailCheckRef.current;

    if (!isValidEmail(value)) {
      setEmailCheck({
        status: "idle",
        message: "",
      });

      return;
    }

    setEmailCheck({
      status: "checking",
      message: "Checking...",
    });

    try {
      const taken = await checkEmail(value);

      if (currentCheck !== emailCheckRef.current){ return; }

      if (taken) {
        setEmailCheck({
          status: "taken",
          message: "Email already registered",
        });

        inputEl?.setCustomValidity(
          "Email already registered"
        );
      } else {
        setEmailCheck({
          status: "available",
          message: "Email available",
        });

        inputEl?.setCustomValidity("");
      }
    } catch (error) {
      console.error(error);

      setEmailCheck({
        status: "idle",
        message: "",
      });
    }
  };

  // HELPERS
  const clearFieldError = (field) => {
    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
    clearFieldError("username");
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    clearFieldError("email");
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    clearFieldError("password");
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
    clearFieldError("confirmPassword");
  };

  // SUBMIT
  const onSubmit = async (e) => {
    e.preventDefault();

    setSubmitError("");

    if (!validateForm()) {return;}

    try {
      setSubmitting(true);

      const result = await register({
        username: username.trim(),
        email: email.trim().toLowerCase(),
        password,
      });

      if (result.success) {
        navigate("/login", {
          state: {
            message:"Account created successfully",
            email,
          },
        });
        return;
      }

      setSubmitError(
        result.error || "Failed to register"
      );
    } catch (error) {
      console.error(error);

      setSubmitError(error?.response?.data?.message || "Failed to register");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitting) {
    return (
      <Loading>Creating account...</Loading>
    );
  }

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Create account</h2>

        <form
          className="register-form"
          onSubmit={onSubmit}
        >
          <Input
            label="Username"
            value={username}
            onChange={handleUsernameChange}
            error={errors.username}
            showError
            required
          />

          <div>
            <Input
              type="email"
              label="Email"
              value={email}
              onChange={handleEmailChange}
              onBlur={(e) =>
                runEmailAvailabilityCheck(
                  e.target.value,
                  e.target
                )
              }
              error={errors.email}
              showError
              required
            />

            {emailCheck.message && (
              <p
                className={`email-status email-status--${emailCheck.status}`}
              >
                {emailCheck.message}
              </p>
            )}
          </div>
          <Input
            type="password"
            label="Password"
            value={password}
            onChange={handlePasswordChange}
            error={errors.password}
            showError
            required
          />
          <Input
            type="password"
            label="Confirm password"
            value={confirmPassword}
            onChange={
              handleConfirmPasswordChange
            }
            error={errors.confirmPassword}
            showError
            required
          />

          {submitError && (
            <ErrorMessage>
              {submitError}
            </ErrorMessage>
          )}

          <Button
            type="submit"
            disabled={submitting}
            className="btn-block"
          >
            Create account
          </Button>
        </form>

        <div className="register-footer">
          <Link to="/login">
            I already have an account
          </Link>
        </div>
      </div>
    </div>
  );
}