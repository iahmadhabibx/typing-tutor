"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/stores/themeStore";
import { useAuthStore } from "@/stores/authStore";
import { setTokens } from "@/lib/api";

export function AppProviders({ children }: { children: React.ReactNode }) {
  const hydrateDom = useThemeStore((s) => s.hydrateDom);
  const accessToken = useAuthStore((s) => s.accessToken);
  const refreshToken = useAuthStore((s) => s.refreshToken);
  const refreshMe = useAuthStore((s) => s.refreshMe);

  useEffect(() => {
    hydrateDom();
  }, [hydrateDom]);

  useEffect(() => {
    setTokens(accessToken, refreshToken);
    if (accessToken) void refreshMe();
  }, [accessToken, refreshToken, refreshMe]);

  return <>{children}</>;
}
