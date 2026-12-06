import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

/** Max content width 1280px (approved, design rules section 9). */
export function PageContainer({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1280px] px-4 sm:px-6", className)}>{children}</div>;
}
