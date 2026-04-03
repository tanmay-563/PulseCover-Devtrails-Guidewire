import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "blue",
  className
}: {
  children: ReactNode;
  tone?: "blue" | "green" | "amber" | "red";
  className?: string;
}) {
  const tones = {
    blue: "bg-cyan-400/10 text-cyan-200 ring-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-200",
    green: "bg-emerald-400/10 text-emerald-200 ring-emerald-400/25",
    amber: "bg-amber-400/10 text-amber-200 ring-amber-400/25",
    red: "bg-rose-400/10 text-rose-200 ring-rose-400/25"
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ring-1 backdrop-blur-md",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function GlassCard({
  children,
  className,
  glow = false
}: {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass-panel rounded-[28px] border border-border p-6",
        glow && "shadow-neon",
        className
      )}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left"
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{description}</p>
    </div>
  );
}

export function StatCard({
  label,
  value,
  detail
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <GlassCard className="h-full p-5">
      <p className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">{value}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{detail}</p>
    </GlassCard>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition",
        variant === "primary"
          ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-white shadow-lg shadow-blue-500/25 hover:scale-[1.01]"
          : "border border-border bg-white/70 text-slate-900 hover:border-blue-300 hover:bg-white dark:bg-white/5 dark:text-white",
        className
      )}
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}
