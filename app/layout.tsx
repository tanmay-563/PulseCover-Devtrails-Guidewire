import type { Metadata } from "next";

import { TopNav } from "@/components/layout/top-nav";
import { ThemeProvider } from "@/components/theme-provider";

import "@/app/globals.css";

export const metadata: Metadata = {
  title: "PulseCover | AI Parametric Income Protection",
  description:
    "PulseCover protects gig workers against loss of income from weather, pollution, curfews, strikes, and partner system outages."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-canvas text-text antialiased">
        <ThemeProvider>
          <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute left-[8%] top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-[120px]" />
            <div className="absolute right-[6%] top-[18%] h-72 w-72 rounded-full bg-violet-500/20 blur-[140px]" />
            <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-[140px]" />
          </div>
          <TopNav />
          <main>{children}</main>
          <footer className="mx-auto mt-16 w-full max-w-7xl px-6 pb-10 text-sm text-slate-500 dark:text-slate-400">
            PulseCover is a demo-ready fintech concept for parametric income protection in India&apos;s gig economy.
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
