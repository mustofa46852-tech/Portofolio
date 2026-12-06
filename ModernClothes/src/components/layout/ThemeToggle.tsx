import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "../../store/themeStore";
import { cn } from "../../lib/cn";

export function ThemeToggle({ className, withLabel = false }: { className?: string; withLabel?: boolean }) {
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
      className={cn("inline-flex min-h-11 items-center gap-3 rounded-full hover:bg-surface-2", withLabel ? "w-full px-3" : "w-11 justify-center", className)}
    >
      {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
      {withLabel && <span className="text-sm">{dark ? "Mode terang" : "Mode gelap"}</span>}
    </button>
  );
}
