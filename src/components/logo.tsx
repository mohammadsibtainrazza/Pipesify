import React from "react";

export function PipesifyLogo({
  size = 32,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient
          id="pipesify-mark-grad"
          x1="2"
          y1="2"
          x2="30"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#6366f1" />
          <stop offset="0.5" stopColor="#4f46e5" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient
          id="pipesify-pipeline-grad"
          x1="8"
          y1="8"
          x2="24"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#e0e7ff" />
        </linearGradient>
      </defs>

      {/* Rounded container */}
      <rect
        width="32"
        height="32"
        rx="9"
        fill="url(#pipesify-mark-grad)"
        className="shadow-sm"
      />

      {/* Pipeline Track: connecting node 1 -> node 2 -> node 3 */}
      <path
        d="M9 10C9 8.89543 9.89543 8 11 8H17C20.3137 8 23 10.6863 23 14C23 17.3137 20.3137 20 17 20H13V24"
        stroke="url(#pipesify-pipeline-grad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Pipeline Nodes */}
      <circle cx="11" cy="8" r="2" fill="white" />
      <circle cx="23" cy="14" r="2.2" fill="white" />
      <circle cx="13" cy="24" r="2" fill="white" />
    </svg>
  );
}

export function PipesifyWordmark({
  size = 32,
  showTagline = false,
  className = "",
}: {
  size?: number;
  showTagline?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <PipesifyLogo size={size} />
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span className="font-sans text-[18px] font-bold tracking-tight text-foreground">
            Pipes<span className="text-accent">ify</span>
          </span>
          <span className="rounded-[4px] bg-accent/10 px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-accent uppercase">
            CRM
          </span>
        </div>
        {showTagline && (
          <span className="mt-1 text-[11px] font-medium text-muted">
            Turn leads into lasting relationships
          </span>
        )}
      </div>
    </div>
  );
}
