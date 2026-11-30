import axios from "axios";
import { useAuthStore } from "@/store/auth";
import { toError } from "./to-error";

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api",
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(toError(error)),
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalizedError = toError(error);
    if (normalizedError.statusCode === 401) {
      useAuthStore.getState().clearSession();
    }
    return Promise.reject(normalizedError);
  },
);

export default axiosInstance;
