import axios from "axios";

const APP_BASE_URL =
process.env.REACT_APP_API_BASE_URL?.replace(/\/$/, "");
console.log("APP_BASE_URL:", APP_BASE_URL);

let logoutCallback = null;

export const setLogoutCallback = (callback) => {
    logoutCallback = callback;
};

const clearSession = () => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("user");
};

export const http = axios.create({
  baseURL: APP_BASE_URL,
  headers: {"Content-Type": "application/json",},
  timeout: 8000,
});

http.interceptors.request.use(
  (config) => {
    const token = typeof window !== "undefined"
    ? localStorage.getItem("authToken")
    : null;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const isUnauthorized = error.response?.status === 401;

    const isLoginRequest = error.config?.url?.includes("auth/login");

    if (isUnauthorized && !isLoginRequest) {
      clearSession();

      if (typeof logoutCallback === "function") {
        logoutCallback();
      }
    }

    return Promise.reject(error);
  }
);