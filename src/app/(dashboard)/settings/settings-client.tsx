"use client";

import { useState } from "react";
import {
  Settings,
  Sun,
  Moon,
  Laptop,
  Database,
  Shield,
  User,
  Building,
  Check,
} from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function SettingsClient({ username }: { username?: string }) {
  const { theme, setTheme } = useTheme();
  const [copied, setCopied] = useState(false);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
            <Settings className="h-4.5 w-4.5" />
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Settings & Workspace
          </h1>
        </div>
        <p className="mt-1 text-sm text-muted">
          Manage your account preferences, interface theme, and workspace details.
        </p>
      </div>

      {/* Theme & Appearance Section */}
      <section className="rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-card)] space-y-4">
        <div>
          <h2 className="text-base font-bold text-foreground">
            Appearance & Interface Theme
          </h2>
          <p className="text-xs text-muted">
            Choose your preferred color theme for Pipesify.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
          {/* Light Mode Card */}
          <button
            type="button"
            onClick={() => setTheme("light")}
            className={`flex items-start gap-4 rounded-xl border p-4 text-left transition-all ${
              theme === "light"
                ? "border-accent bg-accent/5 ring-2 ring-accent/20"
                : "border-border bg-surface hover:border-border-strong hover:bg-surface-raised"
            }`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
              <Sun className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-foreground">Light Theme</span>
                {theme === "light" && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-fg">
                    <Check className="h-3 w-3" />
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-muted">
                Crisp off-white canvas, clean borders, high-clarity typography.
              </p>
            </div>
          </button>

          {/* Dark Mode Card */}
          <button
            type="button"
            onClick={() => setTheme("dark")}
            className={`flex items-start gap-4 rounded-xl border p-4 text-left transition-all ${
              theme === "dark"
                ? "border-accent bg-accent/15 ring-2 ring-accent/30"
                : "border-border bg-surface hover:border-border-strong hover:bg-surface-raised"
            }`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <Moon className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-foreground">Dark Theme</span>
                {theme === "dark" && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-fg">
                    <Check className="h-3 w-3" />
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-muted">
                Deep midnight navy, refined contrast, eye comfort in low light.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* User Profile */}
      <section className="rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-card)] space-y-4">
        <div>
          <h2 className="text-base font-bold text-foreground">
            Account Profile
          </h2>
          <p className="text-xs text-muted">
            Authenticated administrator credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
          <div className="rounded-lg border border-border bg-surface-raised/40 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted">
              <User className="h-3.5 w-3.5 text-accent" />
              <span>Username</span>
            </div>
            <p className="mt-1 font-mono text-sm font-bold text-foreground">
              {username ?? "admin"}
            </p>
          </div>

          <div className="rounded-lg border border-border bg-surface-raised/40 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted">
              <Shield className="h-3.5 w-3.5 text-accent" />
              <span>Access Role</span>
            </div>
            <p className="mt-1 text-sm font-bold text-foreground">
              Workspace Administrator
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack & System Status */}
      <section className="rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-card)] space-y-4">
        <div>
          <h2 className="text-base font-bold text-foreground">
            System Architecture
          </h2>
          <p className="text-xs text-muted">
            Production-grade stack running behind Pipesify.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-2">
          <div className="rounded-lg border border-border bg-surface-raised/40 p-3.5">
            <p className="text-xs font-semibold text-muted">Frontend</p>
            <p className="mt-0.5 text-sm font-bold text-foreground">Next.js 16 (App Router)</p>
            <p className="mt-1 text-[11px] text-muted">Tailwind CSS 4 · React 19</p>
          </div>

          <div className="rounded-lg border border-border bg-surface-raised/40 p-3.5">
            <p className="text-xs font-semibold text-muted">Database</p>
            <p className="mt-0.5 text-sm font-bold text-foreground">PostgreSQL (Prisma Postgres)</p>
            <p className="mt-1 text-[11px] text-muted">Prisma 7 Driver Adapter</p>
          </div>

          <div className="rounded-lg border border-border bg-surface-raised/40 p-3.5">
            <p className="text-xs font-semibold text-muted">Security</p>
            <p className="mt-0.5 text-sm font-bold text-foreground">HMAC-SHA256 Sessions</p>
            <p className="mt-1 text-[11px] text-muted">Timing-safe token verification</p>
          </div>
        </div>
      </section>
    </div>
  );
}
