"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, getAccessToken } from "@/lib/api";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const CATALOG: Record<string, { title: string; description: string }> = {
  first_lesson: { title: "First Steps", description: "Complete your first mastered lesson." },
  accuracy_95: { title: "Sharp Shooter", description: "Reach 95% accuracy in an exercise." },
  accuracy_100: { title: "Perfect Precision", description: "Type an exercise with 100% accuracy." },
  wpm_40: { title: "Getting Speedy", description: "Hit 40 WPM." },
  wpm_60: { title: "Swift Fingers", description: "Hit 60 WPM." },
  wpm_80: { title: "Typing Ace", description: "Hit 80 WPM." },
  streak_3: { title: "Habit Forming", description: "Practice 3 days in a row." },
  streak_7: { title: "Week Warrior", description: "Practice 7 days in a row." },
  streak_30: { title: "Dedicated Typist", description: "Practice 30 days in a row." },
  level_1_complete: { title: "Home Row Hero", description: "Master a Level 1 lesson." },
  level_3_complete: { title: "Three Rows Strong", description: "Master a Level 3 lesson." },
  level_8_complete: { title: "Touch Typing Graduate", description: "Master a Level 8 lesson." },
  practice_60min: { title: "Hour of Power", description: "Accumulate an hour of practice." },
};

export default function AchievementsPage() {
  const [earned, setEarned] = useState<string[]>([]);
  const [xp, setXp] = useState(0);

  useEffect(() => {
    async function load() {
      if (!getAccessToken()) return;
      try {
        const list = await api.get<Array<{ achievement_id: string }>>("/api/achievements");
        setEarned(list.map((a) => a.achievement_id));
        const streak = await api.get<{ xp_total: number }>("/api/streak");
        setXp(streak.xp_total);
      } catch {
        /* ignore */
      }
    }
    void load();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl font-bold">Achievements</h1>
        <p className="mt-2 text-muted">
          {getAccessToken()
            ? `${earned.length} unlocked · ${xp} XP`
            : "Sign in to earn and sync achievements."}
        </p>
      </div>

      {!getAccessToken() && (
        <Link href="/register">
          <Button>Create account</Button>
        </Link>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(CATALOG).map(([id, meta]) => {
          const unlocked = earned.includes(id);
          return (
            <Card
              key={id}
              className={unlocked ? "border-accent/50" : "opacity-60"}
            >
              <p
                className={`text-[10px] font-bold uppercase tracking-wider ${
                  unlocked ? "text-accent" : "text-muted"
                }`}
              >
                {unlocked ? "Unlocked" : "Locked"}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold">{meta.title}</h2>
              <p className="mt-2 text-sm text-muted">{meta.description}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
