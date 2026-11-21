"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeToggle({
  className = "",
  showLabel = false,
}: {
  className?: string;
  showLabel?: boolean;
}) {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        className={`flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted transition hover:bg-surface-raised hover:text-foreground ${className}`}
        aria-label="Toggle theme"
      >
        <span className="h-4 w-4" />
      </button>
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`group relative flex items-center gap-2 rounded-lg border border-border/80 bg-surface/60 px-2.5 py-1.5 text-xs font-medium text-foreground-secondary backdrop-blur-sm transition-all hover:border-accent/40 hover:bg-surface-raised hover:text-foreground active:scale-95 ${className}`}
    >
      <div className="relative flex h-4 w-4 items-center justify-center">
        {isDark ? (
          <Moon className="h-4 w-4 text-indigo-400 transition-transform duration-200 group-hover:-rotate-12" />
        ) : (
          <Sun className="h-4 w-4 text-amber-500 transition-transform duration-200 group-hover:rotate-45" />
        )}
      </div>
      {showLabel && (
        <span className="capitalize">{isDark ? "Dark" : "Light"}</span>
      )}
    </button>
  );
}
