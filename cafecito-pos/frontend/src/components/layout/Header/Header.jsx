import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../../common/Icon/Icon";
import Navigation from "../Navigation/Navigation";
import { useTheme } from "../../../context/ThemeContext";
import { useAuth } from "../../../context/AuthContext";
import "./Header.css";

export default function Header() {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const {user, isAuth, logout} = useAuth();

  // Referencias para manejo de clicks fuera
  const userMenuRef = useRef(null);

  // Cerrar menús con Escape y clicks fuera
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsUserMenuOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogin = () => {
    setIsUserMenuOpen(false);
  };

  const handleRegister = () => {
    setIsUserMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    window.location.reload();
  };

  const handleUserMenuToggle = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  // Generar iniciales del usuario
  const getUserInitials = (userData) => {
    if (!userData) return "U";
    const name =
      userData.username || userData.email || "Usuario";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getUsername = (userData) => {
    if (!userData) return "Usuario";
    return userData.username || userData.email || "Usuario";
  };

  return (
    <header className="header">
      {/* Main Header */}
      <div className="header-main">
        <div className="container">
          <div className="header-content">
            {/* Logo */}
            <Link to="/" className="logo">
              Cafecito Feliz
              <span className="logo-extension">.com</span>
            </Link>
            <div className="navigation">
              <Navigation/>
            </div>
            {/* Right Actions */}
            <div className="header-actions">
              {/* Desktop User Menu */}
              <div
                className="user-menu-container desktop-only"
                ref={userMenuRef}
              >
                <button
                  className={`user-info ${isUserMenuOpen ? "active" : ""}`}
                  onClick={handleUserMenuToggle}
                  aria-label="Menú de usuario"
                  aria-expanded={isUserMenuOpen}
                >
                  <div className="user-avatar">
                    <span className="user-initials">
                      {isAuth ? (
                        getUserInitials(user)
                      ) : (
                        <Icon name="user" size={16} />
                      )}
                    </span>
                  </div>
                  <div className="user-text">
                    <span className="greeting">
                      {isAuth
                        ? `Hola, ${getUsername(user)}`
                        : "Hola, Inicia sesión"}
                    </span>
                    <span className="account-text">
                      {isAuth ? "Mi Cuenta" : "Cuenta y Listas"}
                    </span>
                  </div>
                  <Icon
                    name="chevronDown"
                    size={14}
                    className={`dropdown-arrow ${
                      isUserMenuOpen ? "rotated" : ""
                    }`}
                  />
                </button>

                {/* Desktop User Dropdown */}
                {isUserMenuOpen && (
                  <div className="user-dropdown">
                    {!isAuth ? (
                      <div className="auth-section">
                        <div className="auth-header">
                          <Icon name="user" size={24} />
                          <span>Accede a tu cuenta</span>
                        </div>
                        <Link
                          to="/login"
                          className="auth-btn primary"
                          onClick={handleLogin}
                        >
                          <Icon name="logIn" size={16} />
                          Log In
                        </Link>
                        <Link
                          to="/register"
                          className="auth-btn secondary"
                          onClick={handleRegister}
                        >
                          <Icon name="userPlus" size={16} />
                          Sign Up
                        </Link>
                      </div>
                    ) : (
                      <div className="user-section">
                        <div className="user-profile">
                          <div className="user-avatar large">
                            <span className="user-initials">
                              {getUserInitials(user)}
                            </span>
                          </div>
                          <div className="user-details">
                            <span className="user-name">
                              {getUsername(user)}
                            </span>
                            <span className="user-email">{user?.email}</span>
                          </div>
                        </div>

                        <div className="logout-section">
                          <button className="logout-btn" onClick={handleLogout}>
                            <Icon name="logOut" size={16} />
                            Log Out
                          </button>
                        </div>
                      </div>
                    )}
                    {/* Desktop Theme Toggle */}
                    <div className="themeToggle-container">
                      <p className="themeToggle-text">Theme</p>
                      <button
                        className="theme-btn desktop-only"
                        onClick={toggleTheme}
                        aria-pressed={isDarkMode}
                        aria-label="Cambiar tema"
                      >
                        <Icon name={isDarkMode ? "sun" : "moon"} size={18} />
                      </button>
                    </div>

                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}