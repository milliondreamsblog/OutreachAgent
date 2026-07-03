import { Loader2 } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export const inputCls =
  "w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-fg placeholder:text-subtle outline-none transition-colors focus:border-accent/60 focus:ring-2 focus:ring-accent/20";

export const labelCls = "block text-sm font-medium text-fg mb-1.5";
export const hintCls = "mt-1 text-xs text-subtle";

const VARIANTS = {
  primary:
    "bg-accent text-accent-fg hover:bg-accent/90 disabled:opacity-50 font-medium",
  ghost:
    "border border-line bg-surface-2 text-fg hover:bg-surface hover:border-line/80 disabled:opacity-50",
  danger:
    "border border-red-500/25 bg-red-500/10 text-red-300 hover:bg-red-500/15 disabled:opacity-50",
  subtle: "text-muted hover:text-fg hover:bg-surface-2 disabled:opacity-50",
} as const;

const SIZES = {
  sm: "px-2.5 py-1.5 text-xs gap-1.5 rounded-lg",
  md: "px-3.5 py-2 text-sm gap-2 rounded-lg",
} as const;

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  loading?: boolean;
  children: ReactNode;
}

export function Btn({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  children,
  className = "",
  ...props
}: BtnProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center font-medium transition-colors disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    >
      {loading && <Loader2 className="size-4 animate-spin" />}
      {children}
    </button>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      {children}
      {hint && <span className={hintCls}>{hint}</span>}
    </label>
  );
}
