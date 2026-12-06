import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export function Badge({ children, tone = "accent" }: { children: ReactNode; tone?: "accent" | "neutral" | "warn" }) {
  const tones = {
    accent: "bg-primary text-on-primary",
    neutral: "bg-surface-2 text-fg",
    warn: "bg-bg text-danger border border-danger",
  };
  return <span className={cn("inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider", tones[tone])}>{children}</span>;
}
