import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// Attach the admin token to every request when one is stored
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // File uploads must keep the browser's multipart boundary, so drop the
  // JSON content-type default for FormData bodies.
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  }

  return config;
});

// A rejected token means the session is gone — clear it and bounce to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const onAdminPage = window.location.pathname.startsWith("/admin");

    if ((status === 401 || status === 403) && onAdminPage) {
      localStorage.removeItem("adminToken");
      if (window.location.pathname !== "/admin/login") {
        window.location.href = "/admin/login";
      }
    }

    return Promise.reject(error);
  }
);

export default api;
