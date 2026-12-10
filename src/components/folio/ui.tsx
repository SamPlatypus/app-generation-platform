import type { ButtonHTMLAttributes, ReactNode } from "react";

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

const TONES = {
  accent: "bg-accent text-accent-ink",
  ghost: "border border-line bg-transparent text-paper",
  quiet: "bg-panel text-paper",
  ink: "border border-ink/20 bg-transparent text-ink",
} as const;

export function Button({
  tone = "accent",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: keyof typeof TONES }) {
  return (
    <button
      type={type}
      className={cx(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-card px-4 font-medium",
        "transition-transform duration-150 ease-out active:scale-[0.96] disabled:opacity-50",
        TONES[tone],
        className,
      )}
      {...props}
    />
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-widest text-mute">{label}</span>
      {children}
    </label>
  );
}

export const controlClass =
  "w-full min-h-11 rounded-lg border border-line bg-ink px-3 text-base text-paper placeholder:text-mute";

export function ago(ts: number): string {
  const seconds = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (seconds < 45) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}
