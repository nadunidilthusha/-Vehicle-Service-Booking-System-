// api/authApi.js – POST /api/auth/login
import api from "./axiosInstance";
import { USE_MOCK } from "../utils/constants";
import { wait } from "./mockDb";

export async function login({ username, password }) {
  if (USE_MOCK) {
    await wait(700);
    if (username === "admin" && password === "admin123") return { token: "mock-token", user: { username } };
    throw new Error("Invalid username or password. Please try again.");
  }
  const { data } = await api.post("/auth/login", { username, password });
  return data; // expected: { token, user }
}
