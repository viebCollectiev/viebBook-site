// Visual building blocks for the landing page: spotlights, grid, animated headline, glowing buttons and borders.
import { Fragment, type ReactNode } from "react";

export function Spotlight({ id, className = "", fill = "white" }: { id: string; className?: string; fill?: string }) {
  const filter = `spot-blur-${id}`;
  return (
    <svg
      aria-hidden
      viewBox="0 0 3787 2842"
      fill="none"
      className={`pointer-events-none absolute z-0 h-[169%] w-[138%] opacity-0 animate-spotlight lg:w-[84%] ${className}`}
    >
      <g filter={`url(#${filter})`}>
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill={fill}
          fillOpacity="0.3"
        />
      </g>
      <defs>
        <filter id={filter} x="0.86" y="0.84" width="3785.16" height="2840.26" filterUnits="userSpaceOnUse">
          <feFlood floodOpacity="0" result="bg" />
          <feBlend in="SourceGraphic" in2="bg" result="shape" />
          <feGaussianBlur stdDeviation="151" result="blur" />
        </filter>
      </defs>
    </svg>
  );
}

export function GridBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:100px_100px]" />
      <div className="absolute inset-0 bg-void [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
    </div>
  );
}

// Words fade in one after another, the last ones in lilac.
export function TextGenerate({ text, accentFrom, className = "" }: { text: string; accentFrom: number; className?: string }) {
  const words = text.split(" ");
  return (
    <h1 className={className}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {i > 0 && " "}
          <span
            className={`inline-block opacity-0 animate-word ${i >= accentFrom ? "text-lilac" : "text-white"}`}
            style={{ animationDelay: `${0.15 + i * 0.09}s` }}
          >
            {word}
          </span>
        </Fragment>
      ))}
    </h1>
  );
}

export function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M21.7 2.3a1 1 0 0 0-1.05-.23l-18 7a1 1 0 0 0 .1 1.9l7.4 1.88 1.88 7.4a1 1 0 0 0 1.9.1l7-18a1 1 0 0 0-.23-1.05z" />
    </svg>
  );
}

// Pill button with a spinning conic border.
export function MagicButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`group relative inline-flex h-12 overflow-hidden rounded-lg p-px focus:outline-none focus-visible:ring-2 focus-visible:ring-lilac ${className}`}
    >
      <span className="absolute inset-[-1000%] animate-spin-slow bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
      <span className="relative inline-flex h-full w-full items-center justify-center gap-3 rounded-lg bg-[#020617] px-7 text-sm font-medium text-white backdrop-blur-3xl transition group-hover:bg-[#0b1028]">
        {children}
      </span>
    </a>
  );
}

// Card whose border carries a slowly travelling glow.
export function MovingBorderCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] p-px ${className}`}>
      <div className="absolute inset-[-150%] animate-spin-border bg-[conic-gradient(from_0deg,transparent_0deg,transparent_300deg,#cbacf9_340deg,transparent_360deg)]" />
      <div className="relative h-full rounded-[calc(1.75rem-1px)] border border-white/[.08] bg-[linear-gradient(90deg,rgba(4,7,29,1)_0%,rgba(12,14,35,1)_100%)]">
        {children}
      </div>
    </div>
  );
}
