import type {
  ApiSuccessResponse,
  AuthSession,
  AuthTokens,
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from "@/types";
import { axiosInstance } from "./axios-instance";

export const authApi = {
  async login(payload: LoginPayload): Promise<AuthSession> {
    const { data } = await axiosInstance.post<ApiSuccessResponse<AuthSession>>(
      "/auth/login",
      payload,
    );
    return data.data;
  },

  async register(payload: RegisterPayload): Promise<AuthSession> {
    const { data } = await axiosInstance.post<ApiSuccessResponse<AuthSession>>(
      "/auth/register",
      payload,
    );
    return data.data;
  },

  async me(): Promise<AuthUser> {
    const { data } =
      await axiosInstance.get<ApiSuccessResponse<AuthUser>>("/auth/me");
    return data.data;
  },

  async refresh(refreshToken: string): Promise<AuthTokens> {
    const { data } = await axiosInstance.post<ApiSuccessResponse<AuthTokens>>(
      "/auth/refresh",
      { refreshToken },
    );
    return data.data;
  },

  async logout(): Promise<void> {
    await axiosInstance.post("/auth/logout");
  },
};
