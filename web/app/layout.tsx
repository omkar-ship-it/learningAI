import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Nav } from "@/components/Nav";
import "./globals.css";

const ui = Inter({ subsets: ["latin"], variable: "--font-ui", display: "swap" });
const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Learning AI · Omkar Ramu Bandi", template: "%s · Learning AI" },
  description: "A product leader's six-month path from machine learning to agentic AI, with a portfolio of real-world projects.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${ui.variable} ${display.variable}`}>
      <body>
        <Nav />
        <main className="mx-auto w-full max-w-[1080px] px-5 pb-24 pt-6 sm:px-8">{children}</main>
        <footer className="mx-auto max-w-[1080px] px-5 pb-10 text-[13px] text-[var(--faint)] sm:px-8">
          Learning in public · plan and projects at{" "}
          <a className="underline underline-offset-2" href="https://github.com/omkar-ship-it/learningAI">github.com/omkar-ship-it/learningAI</a>
        </footer>
      </body>
    </html>
  );
}
