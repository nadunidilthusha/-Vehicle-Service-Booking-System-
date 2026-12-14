// api/axiosInstance.js – one Axios client for the whole app
import axios from "axios";
import { API_URL, TOKEN_KEY } from "../utils/constants";

const api = axios.create({ baseURL: API_URL, timeout: 15000 });

// send the JWT with every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// if the token is rejected, go back to the login page
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && !location.pathname.endsWith("/admin/login")) {
      localStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
      window.location.href = "/admin/login";
    }
    err.message = err.response?.data?.message || err.message;
    return Promise.reject(err);
  }
);

export default api;
