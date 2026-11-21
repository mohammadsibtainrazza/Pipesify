"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Kanban,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield,
} from "lucide-react";
import { PipesifyLogo, PipesifyWordmark } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { LogoutButton } from "./logout-button";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const MAIN_NAV: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Leads", href: "/contacts", icon: Users },
  { label: "Pipeline", href: "/deals", icon: Kanban },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
];

const WORKSPACE_NAV: NavItem[] = [
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar({ username }: { username?: string }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("pipesify-sidebar-collapsed");
    if (saved !== null) {
      setCollapsed(saved === "true");
    }
  }, []);

  const toggleCollapsed = () => {
    const next = !collapsed;
    setCollapsed(next);
    localStorage.setItem("pipesify-sidebar-collapsed", String(next));
  };

  return (
    <aside
      className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border bg-surface transition-all duration-300 ease-in-out md:flex ${
        collapsed ? "w-20 px-3 py-5" : "w-64 px-4 py-5"
      }`}
    >
      {/* Top Header / Brand */}
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 overflow-hidden transition-opacity hover:opacity-90"
          title="Pipesify Home"
        >
          {collapsed ? (
            <div className="mx-auto flex h-10 w-10 items-center justify-center">
              <PipesifyLogo size={32} />
            </div>
          ) : (
            <PipesifyWordmark size={30} />
          )}
        </Link>

        {!collapsed && (
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-border/80 text-muted transition hover:bg-surface-raised hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}
      </div>

      {collapsed && (
        <div className="mb-4 flex justify-center">
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-border/80 text-muted transition hover:bg-surface-raised hover:text-foreground"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Navigation Sections */}
      <div className="flex flex-1 flex-col gap-6 overflow-y-auto overflow-x-hidden">
        {/* PIPESIFY Group */}
        <div>
          {!collapsed && (
            <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-muted uppercase">
              Pipesify
            </p>
          )}
          <nav className="flex flex-col gap-1">
            {MAIN_NAV.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={`group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                    active
                      ? "bg-accent/10 font-semibold text-accent shadow-sm"
                      : "text-foreground-secondary hover:bg-surface-raised hover:text-foreground"
                  } ${collapsed ? "justify-center px-0" : ""}`}
                >
                  {/* Left active indicator pill */}
                  {active && (
                    <span className="absolute top-1.5 bottom-1.5 left-0 w-1 rounded-r-full bg-accent" />
                  )}
                  <Icon
                    className={`h-4.5 w-4.5 shrink-0 transition-transform group-hover:scale-105 ${
                      active ? "text-accent" : "text-muted group-hover:text-foreground"
                    }`}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                  {!collapsed && item.badge && (
                    <span className="ml-auto rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* WORKSPACE Group */}
        <div>
          {!collapsed && (
            <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-muted uppercase">
              Workspace
            </p>
          )}
          <nav className="flex flex-col gap-1">
            {WORKSPACE_NAV.map((item) => {
              const Icon = item.icon;
              const active = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={`group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                    active
                      ? "bg-accent/10 font-semibold text-accent shadow-sm"
                      : "text-foreground-secondary hover:bg-surface-raised hover:text-foreground"
                  } ${collapsed ? "justify-center px-0" : ""}`}
                >
                  {active && (
                    <span className="absolute top-1.5 bottom-1.5 left-0 w-1 rounded-r-full bg-accent" />
                  )}
                  <Icon
                    className={`h-4.5 w-4.5 shrink-0 transition-transform group-hover:scale-105 ${
                      active ? "text-accent" : "text-muted group-hover:text-foreground"
                    }`}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* User profile section & Theme at bottom */}
      <div className="mt-auto border-t border-border pt-4">
        {collapsed ? (
          <div className="flex flex-col items-center gap-3">
            <div
              title={`${username ?? "User"} (Workspace Admin)`}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white shadow-sm"
            >
              {(username ?? "U").slice(0, 2).toUpperCase()}
            </div>
            <ThemeToggle />
            <LogoutButton />
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-muted">Appearance</span>
              <ThemeToggle showLabel />
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-surface-raised/50 p-2.5">
              <div className="relative">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white shadow-sm">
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
                  <span>Sales Workspace</span>
                </div>
              </div>
              <LogoutButton />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
