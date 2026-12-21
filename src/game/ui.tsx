import { clsx, type ClassValue } from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import type { Probe } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const field =
  "min-h-11 w-full border border-line bg-bg px-3 text-sm text-fg outline-none focus:border-amber";

export function Button({
  variant = "ghost",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" | "ok" }) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 px-3 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40",
        variant === "primary" && "bg-amber text-ink hover:opacity-90",
        variant === "ghost" && "border border-line bg-raised text-fg hover:border-amber",
        variant === "danger" && "border border-danger text-danger hover:bg-raised",
        variant === "ok" && "bg-ok text-ink",
        className,
      )}
      {...props}
    />
  );
}

export function Panel({
  title,
  aside,
  children,
  className,
}: {
  title?: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("border border-line bg-surface", className)}>
      {title ? (
        <header className="flex items-center justify-between gap-3 border-b border-line px-3 py-2">
          <h2 className="text-sm font-medium">{title}</h2>
          {aside}
        </header>
      ) : null}
      <div className="p-3">{children}</div>
    </section>
  );
}

export function Meter({
  value,
  max,
  tone = "amber",
}: {
  value: number;
  max: number;
  tone?: "amber" | "ok" | "danger";
}) {
  const pct = Math.max(0, Math.min(100, max <= 0 ? 0 : (value / max) * 100));
  return (
    <div className="h-2 bg-raised">
      <div
        className={cn("h-full", tone === "amber" && "bg-amber", tone === "ok" && "bg-ok", tone === "danger" && "bg-danger")}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-widest text-muted">{children}</p>;
}

export function ProbeCard({ probe, layers }: { probe: Probe; layers: boolean }) {
  return (
    <div className="border border-line bg-bg p-3">
      <p className={cn("text-sm", probe.service ? "text-ok" : probe.ping ? "text-amber" : "text-danger")}>{probe.note}</p>
      <ul className="mt-3 space-y-2">
        {probe.hops.map((hop) => (
          <li key={hop.name} className="grid grid-cols-[2.5rem_auto_1fr] items-baseline gap-2 text-sm">
            <span className={cn("font-mono", hop.ok ? "text-ok" : "text-danger")}>{hop.ok ? "ok" : "ko"}</span>
            <span className="font-medium">
              {layers ? <span className="mr-2 font-mono text-xs text-amber">{hop.layer}</span> : null}
              {hop.name}
            </span>
            <span className="text-muted">{hop.detail}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 font-mono text-xs text-muted">
        ping {probe.ping ? "ok" : "échec"} · service {probe.service ? "ok" : "échec"} · gros paquet {probe.big ? "ok" : "échec"}
      </p>
    </div>
  );
}
