import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080",
});

// 🔐 JWT automatically add hoga
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 🔐 ADMIN USERS API
export const getAllUsersApi = () => API.get("/admin/users");

export default API;
