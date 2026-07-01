import { createContext, useContext, useState, useCallback } from "react";
import Toast from "../components/common/Toast";
import "./ToastContext.css"

const ToastContext = createContext();
const VALID_TYPES = ["info", "success", "warning", "error"];

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback(
    ({
      title = "",
      message = "",
      type = "info",
      duration = 3000,
    }) => {
      const safeType = VALID_TYPES.includes(type) ? type : "info";
      const id = Date.now();

      setToasts((prev) => [
        ...prev,
        {
          id,
          title,
          message,
          type: safeType,
        },
      ]);

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    },
    []
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div className="toast-container">
        {toasts.map((t) => (
          <Toast
            key={t.id}
            title={t.title}
            message={t.message}
            type={t.type}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}