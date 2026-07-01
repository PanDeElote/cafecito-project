import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  loginUser as loginService,
  logout as logoutService,
  registerUser as registerService,
} from "../services/auth";
import { setLogoutCallback } from "../services/http";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  const clearStorage = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
  };

  const getToken = useCallback(() => {
    return localStorage.getItem("authToken");
  }, []);

  // Inicializar sesión desde localStorage
  useEffect(() => {
    try {
      const token = getToken();
      const storedUser = localStorage.getItem("user");

      if (token && storedUser) {
        const parsedUser = JSON.parse(storedUser);

        setUser(parsedUser);
        setIsAuth(true);
      }
    } catch (error) {
      console.error("Auth initialization error:", error);
      clearStorage();
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  const login = useCallback(async (credentials) => {
    try {
      const { user } = await loginService(credentials);
      console.log("AuthContext login", credentials);

      setUser(user);
      setIsAuth(true);

      return {
        success: true,
        user,
      };
    } catch (error) {
      return {
        success: false,
        error:
        error?.response?.data?.message ||
        "Login failed",
      };
    }
  },
  []
  );

  const register = useCallback(async (userData) => {
    try {
      const email = await registerService(userData);

      return {
        success: true,
        email,
      };
    } catch (error) {
      return {
        success: false,
        error:
        error?.response?.data?.message ||
        "Register failed",
      };
    }
  },
  []
  );

  const logout = useCallback(() => {
    logoutService();

    setUser(null);
    setIsAuth(false);
  }, []);

  useEffect(() => {
    setLogoutCallback(logout);
  }, [logout]);

  const hasRole = useCallback(
    (role) => user?.role === role,
    [user]
  );

  const value = useMemo(
    () => ({
      user,
      isAuth,
      loading,

      login,
      register,
      logout,

      getToken,
      hasRole,

      isAdmin: user?.role === "admin",
      isSeller: user?.role === "seller",
    }),
    [
      user,
      isAuth,
      loading,
      login,
      register,
      logout,
      getToken,
      hasRole,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within AuthProvider"
    );
  }

  return context;
}