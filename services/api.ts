import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost/alpem_project/api";

const api = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor untuk error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 404) {
      console.error("Resource not found");
    }
    return Promise.reject(error);
  }
);

export default api;
