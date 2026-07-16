import axios from "axios";
import toast from "react-hot-toast";

const api = axios.create({
  baseURL: "http://127.0.0.1:5000/api",
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response) {
      // Unauthorized or expired JWT
      if (error.response.status === 401) {
        localStorage.removeItem("token");

        toast.error("Session expired. Please login again.");

        setTimeout(() => {
          window.location.href = "/";
        }, 1000);
      }
    }

    return Promise.reject(error);
  }
);

export default api;