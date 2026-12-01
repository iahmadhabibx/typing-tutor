"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { FingerLegend, VirtualKeyboard } from "@/components/keyboard/VirtualKeyboard";
import { useEffect, useState } from "react";

const previewChars = ["a", "s", "d", "f", "j", "k", "l", ";", " "];

export default function HomePage() {
  const [active, setActive] = useState("f");

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % previewChars.length;
      setActive(previewChars[i]);
    }, 900);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-20 pb-16 md:space-y-24">
      <section className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold uppercase tracking-[0.22em] text-accent"
          >
            Touch typing academy
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-display text-5xl font-extrabold leading-[1.05] text-foreground md:text-6xl lg:text-7xl"
          >
            Finger<span className="text-accent">Forge</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-xl text-lg text-muted md:text-xl"
          >
            Build real muscle memory with all ten fingers. Accuracy first, then speed — guided by a
            living keyboard that shows exactly which finger to use.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex flex-wrap gap-3"
          >
            <Link href="/onboarding">
              <Button size="lg">Start Learning</Button>
            </Link>
            <Link href="/learn">
              <Button size="lg" variant="secondary">
                Browse curriculum
              </Button>
            </Link>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.45 }}
          className="lg:-mr-2"
        >
          <VirtualKeyboard activeChar={active} emphasizeHomeRow />
        </motion.div>
      </section>

      <section className="space-y-5">
        <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
          The ten-finger method
        </h2>
        <p className="max-w-2xl text-muted md:text-lg">
          Each finger owns a zone of the keyboard. Rest on the home row — A S D F and J K L ; — and
          reach outward without looking down. FingerForge color-codes every key so the right finger
          becomes instinct.
        </p>
        <FingerLegend />
      </section>

      <section className="grid gap-8 md:grid-cols-3 md:gap-10">
        {[
          {
            title: "Structured path",
            body: "Eight progressive levels from home row foundations to advanced real-world typing.",
          },
          {
            title: "Live finger coaching",
            body: "The virtual keyboard highlights the next key and the finger that should press it.",
          },
          {
            title: "Accuracy before speed",
            body: "Mastery unlocks the next lesson — not clicks. Weak keys get targeted drills.",
          },
        ].map((f) => (
          <div key={f.title} className="space-y-2 border-t-2 border-accent/30 pt-4">
            <h3 className="font-display text-xl font-bold text-foreground">{f.title}</h3>
            <p className="text-muted">{f.body}</p>
          </div>
        ))}
      </section>

      <section className="rounded-xl border border-border bg-elevated p-7 shadow-soft md:p-10">
        <h2 className="font-display text-3xl font-bold text-foreground">How learning works</h2>
        <ol className="mt-7 grid gap-5 md:grid-cols-4">
          {[
            "Learn posture & home row",
            "Add rows one at a time",
            "Train words & sentences",
            "Build speed with accuracy",
          ].map((step, i) => (
            <li key={step} className="space-y-2">
              <span className="font-mono-typing text-sm font-semibold text-accent">
                0{i + 1}
              </span>
              <p className="font-medium text-foreground">{step}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <Link href="/onboarding">
            <Button>Begin your first lesson</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
