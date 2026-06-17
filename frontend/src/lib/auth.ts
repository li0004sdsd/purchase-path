import api from "./api";
import { Token, UserOut } from "@/types";

export async function login(email: string, password: string): Promise<Token> {
  const params = new URLSearchParams();
  params.append("username", email);
  params.append("password", password);
  const res = await api.post<Token>("/auth/login", params, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
  localStorage.setItem("access_token", res.data.access_token);
  return res.data;
}

export async function register(email: string, password: string): Promise<UserOut> {
  const res = await api.post<UserOut>("/auth/register", { email, password });
  return res.data;
}

export function logout(): void {
  localStorage.removeItem("access_token");
}

export function isLoggedIn(): boolean {
  if (typeof window === "undefined") return false;
  return !!localStorage.getItem("access_token");
}
