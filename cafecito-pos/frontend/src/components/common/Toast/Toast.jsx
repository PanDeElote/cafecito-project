import "./Toast.css"
import { FiInfo, FiCheckCircle, FiAlertTriangle, FiXCircle } from "react-icons/fi";

export default function Toast({ title, message, type = "info" }) {
  const icons = {
    info: <FiInfo />,
    success: <FiCheckCircle />,
    warning: <FiAlertTriangle />,
    error: <FiXCircle />
  };

  return (
    <div className={`toast toast-${type}`}>
      <div className="toast-icon">{icons[type]}</div>

      <div className="toast-content">
        {title && <div className="toast-title">{title}</div>}
        <div className="toast-message">{message}</div>
      </div>
    </div>
  );
}