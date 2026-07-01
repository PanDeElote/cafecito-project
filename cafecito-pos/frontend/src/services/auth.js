import { http } from "./http";

// 📝 Register
export const registerUser = async (userData) => {
  try {
    const response = await http.post("/auth/register", userData);

    const { user } = response.data;

    if (!user) {
      throw new Error("Invalid register response");
    }

    return user;
  } catch (error) {
    console.error(
      "Error registering user:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// 🔐 Login
export const loginUser = async (credentials) => {
  try {
    console.log("loginUser called", credentials);
    console.log("Sending request...");
    const response = await http.post("/auth/login", credentials);
    const { token, user } = response.data;
    console.log("Response:", response.data);

    if (!token || !user) {
      throw new Error(
        "Invalid login response"
      );
    }

    localStorage.setItem("authToken",token);
    localStorage.setItem("user", JSON.stringify(user));

    return { token, user };
  } catch (error) {
    console.error(
      "Error logging in:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// 🔍 Check email
export const checkEmail = async (email) => {
  try {
    const response = await http.get(
      "/auth/check-email",
      {
        params: { email },
      }
    );

    return response.data.taken;
  } catch (error) {
    console.error(
      "Error checking email:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// 👤 Current user
export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem("user");

    return user
    ? JSON.parse(user)
    : null;
  } catch {
    return null;
  }
};

// 🔑 Current token
export const getToken = () => {
  return localStorage.getItem("authToken");
};

// 🚪 Logout
export const logout = () => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("user");
};