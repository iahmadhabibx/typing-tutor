"use client";

import { useEffect, useState } from "react";
import { useThemeStore } from "@/stores/themeStore";
import { useAuthStore } from "@/stores/authStore";
import { api, getAccessToken } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function SettingsPage() {
  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);
  const user = useAuthStore((s) => s.user);
  const [prefs, setPrefs] = useState({
    show_finger_hints: true,
    allow_backspace: true,
    daily_goal_minutes: 15,
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      if (!getAccessToken()) return;
      try {
        const p = await api.get<typeof prefs>("/api/users/preferences");
        setPrefs({
          show_finger_hints: p.show_finger_hints,
          allow_backspace: p.allow_backspace,
          daily_goal_minutes: p.daily_goal_minutes,
        });
      } catch {
        /* ignore */
      }
    }
    void load();
  }, []);

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="font-display text-4xl font-bold">Settings</h1>

      <Card className="space-y-4">
        <h2 className="font-display text-xl font-bold">Appearance</h2>
        <div className="flex gap-2">
          <Button
            variant={theme === "light" ? "primary" : "secondary"}
            onClick={() => setTheme("light")}
          >
            Light
          </Button>
          <Button
            variant={theme === "dark" ? "primary" : "secondary"}
            onClick={() => setTheme("dark")}
          >
            Dark
          </Button>
        </div>
      </Card>

      <Card className="space-y-4">
        <h2 className="font-display text-xl font-bold">Practice preferences</h2>
        <label className="flex items-center justify-between gap-4 text-sm font-medium">
          Show finger hints
          <input
            type="checkbox"
            className="h-4 w-4 accent-[var(--accent)]"
            checked={prefs.show_finger_hints}
            onChange={(e) => setPrefs((p) => ({ ...p, show_finger_hints: e.target.checked }))}
          />
        </label>
        <label className="flex items-center justify-between gap-4 text-sm font-medium">
          Allow backspace
          <input
            type="checkbox"
            className="h-4 w-4 accent-[var(--accent)]"
            checked={prefs.allow_backspace}
            onChange={(e) => setPrefs((p) => ({ ...p, allow_backspace: e.target.checked }))}
          />
        </label>
        <label className="flex items-center justify-between gap-4 text-sm font-medium">
          Daily goal (minutes)
          <input
            type="number"
            min={5}
            max={120}
            value={prefs.daily_goal_minutes}
            onChange={(e) =>
              setPrefs((p) => ({ ...p, daily_goal_minutes: Number(e.target.value) }))
            }
            className="h-9 w-20 rounded-lg border border-border-strong bg-background px-2 text-sm outline-none focus-visible:border-accent focus-visible:shadow-ring"
          />
        </label>
        {user && (
          <Button
            onClick={async () => {
              await api.patch("/api/users/preferences", prefs);
              setSaved(true);
              setTimeout(() => setSaved(false), 2000);
            }}
          >
            Save preferences
          </Button>
        )}
        {saved && <p className="text-sm text-success">Saved.</p>}
      </Card>

      <Card>
        <h2 className="font-display text-xl font-bold">Account</h2>
        <p className="mt-2 text-muted">
          {user ? `${user.display_name} · ${user.email}` : "Browsing as guest — progress is local."}
        </p>
      </Card>
    </div>
  );
}
