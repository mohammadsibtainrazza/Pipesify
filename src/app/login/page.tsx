import type { Metadata } from "next";
import { LoginForm } from "./login-form";
import { PipesifyLogo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { KeyRound, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Sign In | Pipesify CRM",
  description: "Sign in to your Pipesify CRM account to manage leads and sales pipeline.",
};

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background px-6 py-12">
      {/* Top right theme toggle */}
      <div className="absolute top-6 right-6">
        <ThemeToggle showLabel />
      </div>

      <div className="w-full max-w-md animate-fade-in">
        {/* Brand Header */}
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-600 shadow-xl shadow-indigo-500/20">
            <PipesifyLogo size={36} />
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Pipes<span className="text-accent">ify</span>
            </span>
            <span className="rounded-md bg-accent/10 px-2 py-0.5 text-[10px] font-bold text-accent uppercase tracking-wider">
              CRM
            </span>
          </div>

          <p className="mt-2 text-sm font-medium text-foreground-secondary">
            Turn leads into lasting relationships.
          </p>
          <p className="mt-0.5 text-xs text-muted">
            Lead Management &amp; Sales Pipeline Platform
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl border border-border bg-surface p-7 shadow-xl shadow-black/5 dark:shadow-black/20 sm:p-8">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-foreground">
              Sign In
            </h2>
            <p className="text-xs text-muted">
              Enter your credentials to access your sales workspace.
            </p>
          </div>

          <LoginForm />
        </div>

        {/* Development Demo Login Notice */}
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border/70 bg-surface-raised/40 p-3.5 text-xs text-muted">
          <KeyRound className="h-4 w-4 shrink-0 text-accent mt-0.5" />
          <div>
            <span className="font-semibold text-foreground">
              Development Access:
            </span>{" "}
            Username:{" "}
            <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-foreground font-semibold">
              admin
            </code>{" "}
            / Password:{" "}
            <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-foreground font-semibold">
              admin123
            </code>
          </div>
        </div>
      </div>
    </div>
  );
}
