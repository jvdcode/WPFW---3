import { apiRequest } from "./client.js";

export const register = credentials =>
  apiRequest("/auth/register", { method: "POST", body: credentials });

export const login = credentials =>
  apiRequest("/auth/login", { method: "POST", body: credentials });

export const logout = () =>
  apiRequest("/auth/logout", { method: "POST" });

export const getMe = () =>
  apiRequest("/auth/me");