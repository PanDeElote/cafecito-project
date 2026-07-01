import React from "react";
import "./Button.css";

export default function Button({
  children,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  size = "base",
  className = "",
  ...props
}) {
  const buttonClasses = [
    "btn",
    `btn-${variant}`,
    size !== "base" ? `btn-${size}` : "",
    disabled ? "btn-disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleClick = (e) => {
    // evita submits accidentales
    if (type === "button") {
      e.preventDefault();
    }

    if (disabled) {
      return;
    }

    onClick?.(e);
  };

  return (
    <button
      type={type}
      className={buttonClasses}
      disabled={disabled}
      aria-disabled={disabled}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
}