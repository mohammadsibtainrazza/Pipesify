"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  LayoutDashboard,
  Users,
  Kanban,
  BarChart3,
  Settings,
  Shield,
} from "lucide-react";
import { PipesifyWordmark } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { LogoutButton } from "./logout-button";

const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Leads", href: "/contacts", icon: Users },
  { label: "Pipeline", href: "/deals", icon: Kanban },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function MobileSidebar({ username }: { username?: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface/90 px-4 backdrop-blur md:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={open}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/80 text-foreground transition hover:bg-surface-raised"
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link href="/dashboard" className="flex items-center">
          <PipesifyWordmark size={28} />
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>

      {/* Drawer + backdrop */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${
          open ? "" : "pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-200 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Panel */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className={`absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col border-r border-border bg-surface px-5 py-6 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-border">
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="flex items-center"
            >
              <PipesifyWordmark size={28} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/80 text-muted transition hover:bg-surface-raised hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mt-6 flex flex-1 flex-col gap-1.5 overflow-y-auto">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-accent/10 font-semibold text-accent"
                      : "text-foreground-secondary hover:bg-surface-raised hover:text-foreground"
                  }`}
                >
                  <Icon
                    className={`h-4.5 w-4.5 ${
                      active ? "text-accent" : "text-muted"
                    }`}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer User Profile */}
          <div className="mt-auto border-t border-border pt-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium text-muted">Theme</span>
              <ThemeToggle showLabel />
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-surface-raised/50 p-2.5">
              <div className="relative">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
                  {(username ?? "U").slice(0, 2).toUpperCase()}
                </span>
                <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-emerald-500" />
              </div>
              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-sm font-semibold text-foreground">
                  {username ?? "User"}
                </p>
                <div className="flex items-center gap-1 text-[11px] text-muted">
                  <Shield className="h-3 w-3 text-accent" />
                  <span>Workspace Admin</span>
                </div>
              </div>
              <LogoutButton />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
