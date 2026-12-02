import type { Metadata } from "next";
import { Outfit, Lexend, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const display = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Lexend({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "FingerForge — Touch Typing Tutor",
  description:
    "Learn touch typing with all ten fingers. Structured lessons, real-time finger guidance, and accuracy-first practice.",
  applicationName: "FingerForge",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} text-[17px] leading-relaxed subpixel-antialiased`}
      >
        <AppProviders>
          <Navbar />
          <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-7xl px-4 py-5 md:py-7">
            {children}
          </main>
        </AppProviders>
      </body>
    </html>
  );
}
