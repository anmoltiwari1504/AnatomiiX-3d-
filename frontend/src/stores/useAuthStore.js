import { create } from "zustand";
import {
  fetchCurrentUser,
  loginStudent,
  registerStudent,
  updateUserProfile,
} from "@/lib/apiClient";

const TOKEN_STORAGE_KEY = "anatomix_auth_token";

export const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  hydrated: false,

  hydrate: async () => {
    if (typeof window === "undefined") return;
    const savedToken = window.localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!savedToken) {
      set({ user: null, token: null, hydrated: true });
      return;
    }

    try {
      const res = await fetchCurrentUser(savedToken);
      set({ user: res.user, token: savedToken, hydrated: true });
    } catch {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
      set({ user: null, token: null, hydrated: true });
    }
  },

  login: async ({ email, password }) => {
    const res = await loginStudent({ email, password });
    if (typeof window !== "undefined") {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, res.token);
    }
    set({ user: res.user, token: res.token, hydrated: true });
    return res.user;
  },

  register: async (payload) => {
    const res = await registerStudent(payload);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, res.token);
    }
    set({ user: res.user, token: res.token, hydrated: true });
    return res.user;
  },

  updateProfile: async (payload) => {
    const token = get().token;
    if (!token) throw new Error("Not authenticated.");
    const res = await updateUserProfile(token, payload);
    set({ user: res.user });
    return res.user;
  },

  logout: () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
    set({ user: null, token: null, hydrated: true });
  },
}));
