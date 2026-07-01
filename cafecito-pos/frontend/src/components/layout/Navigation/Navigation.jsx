import { NavLink } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import Button from "../../common/Button/Button";
import "./Navigation.css";

export default function Navigation() {
  const {
    isAuth,
    isAdmin,
    logout,
    user,
  } = useAuth();

  const getLinkClassName = ({
    isActive,
  }) =>
    `navigation-link ${
      isActive
        ? "navigation-link--active"
        : ""
    }`;

  return (
    <nav
      className="navigation"
      aria-label="Main navigation"
    >
      <div className="navigation-links">
        <NavLink
          to="/"
          end
          className={getLinkClassName}
        >
          Sales
        </NavLink>

        {isAuth && (
          <>
            <NavLink
              to="/customers"
              className={getLinkClassName}
            >
              Customers
            </NavLink>

            <NavLink
              to="/history"
              className={getLinkClassName}
            >
              Sales History
            </NavLink>

            {isAdmin && (
              <NavLink
                to="/products"
                className={getLinkClassName}
              >
                Products
              </NavLink>
            )}
          </>
        )}
      </div>

      <div className="navigation-user">
        {isAuth ? (
          <>
            <div className="navigation-user-info">
              <span className="navigation-user-name">
                {user?.displayName ??
                  user?.name ??
                  user?.email}
              </span>

              <span className="navigation-user-role">
                {user?.role}
              </span>
            </div>

            <Button
              variant="secondary"
              onClick={logout}
            >
              Log out
            </Button>
          </>
        ) : (
          <>
            <NavLink
              to="/login"
              className={getLinkClassName}
            >
              Login
            </NavLink>

            <NavLink
              to="/register"
              className={getLinkClassName}
            >
              Register
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}