"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { api, setTokens, clearTokens } from "@/lib/api";
import { mergeGuestProgress } from "@/lib/guestProgress";

export interface AuthUser {
  id: string;
  email: string;
  display_name: string;
  created_at: string;
}

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  setSession: (access: string, refresh: string, user: AuthUser) => void;
  logout: () => void;
  refreshMe: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, displayName: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      setSession: (access, refresh, user) => {
        setTokens(access, refresh);
        set({ accessToken: access, refreshToken: refresh, user });
      },
      logout: () => {
        clearTokens();
        set({ user: null, accessToken: null, refreshToken: null });
      },
      refreshMe: async () => {
        const token = get().accessToken;
        if (!token) return;
        setTokens(token, get().refreshToken);
        try {
          const user = await api.get<AuthUser>("/api/auth/me");
          set({ user });
        } catch {
          get().logout();
        }
      },
      login: async (email, password) => {
        const tokens = await api.post<{ access_token: string; refresh_token: string }>(
          "/api/auth/login",
          { email, password },
        );
        setTokens(tokens.access_token, tokens.refresh_token);
        set({ accessToken: tokens.access_token, refreshToken: tokens.refresh_token });
        const user = await api.get<AuthUser>("/api/auth/me");
        set({ user });
        await mergeGuestProgress();
      },
      register: async (email, password, displayName) => {
        const tokens = await api.post<{ access_token: string; refresh_token: string }>(
          "/api/auth/register",
          { email, password, display_name: displayName },
        );
        setTokens(tokens.access_token, tokens.refresh_token);
        set({ accessToken: tokens.access_token, refreshToken: tokens.refresh_token });
        const user = await api.get<AuthUser>("/api/auth/me");
        set({ user });
        await mergeGuestProgress();
      },
    }),
    {
      name: "ff-auth",
      partialize: (s) => ({
        user: s.user,
        accessToken: s.accessToken,
        refreshToken: s.refreshToken,
      }),
    },
  ),
);
