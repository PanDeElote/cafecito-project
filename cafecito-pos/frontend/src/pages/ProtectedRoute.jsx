import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/common/Loading/Loading";

export default function ProtectedRoute({
  children,
  redirectTo = "/login",
  allowedRoles = null,
}) {
  const location = useLocation();
  const { user,  isAuth,  loading } = useAuth();

  if (loading) {
    return (
      <Loading>
        Loading session...
      </Loading>
    );
  }

  if (!isAuth) {
    return (
      <Navigate
        to={redirectTo}
        replace
        state={{
          from: location,
        }}
      />
    );
  }

  if (allowedRoles && ( !user || !allowedRoles.includes(user.role))){
    return (
      <div
        style={{  textAlign: "center",  padding: "48px",}}
      >
        <h2>Access denied</h2>
        <p>
          You do not have permission to access this page.
        </p>
      </div>
    );
  }

  return children;
}