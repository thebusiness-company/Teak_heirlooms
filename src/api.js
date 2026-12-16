import axios from "axios";
import { jwtDecode } from "jwt-decode";

export const BASEURL = import.meta.env.VITE_BASE_URL || "http://127.0.0.1:8000";
export const API_URL = import.meta.env.VITE_BASE_URL || "http://127.0.0.1:8000";

const api = axios.create({
  baseURL: `${BASEURL}/api/`,
});

let refreshPromise = null;

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const current_time = Math.floor(Date.now() / 1000);
        if (decoded.exp > current_time) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch {
        localStorage.removeItem("access");
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const url = originalRequest?.url || "";
    const isAuthEndpoint = url.includes("token/");

    if (status === 401 && !isAuthEndpoint && !originalRequest?._retry) {
      const refresh = localStorage.getItem("refresh");
      if (!refresh) {
        localStorage.removeItem("access");
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      try {
        if (!refreshPromise) {
          refreshPromise = axios
            .post(`${BASEURL}/api/token/refresh/`, { refresh })
            .then((res) => {
              localStorage.setItem("access", res.data.access);
              if (res.data.refresh) {
                localStorage.setItem("refresh", res.data.refresh);
              }
              return res.data.access;
            })
            .finally(() => {
              refreshPromise = null;
            });
        }

        const newAccess = await refreshPromise;
        originalRequest.headers.Authorization = `Bearer ${newAccess}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
