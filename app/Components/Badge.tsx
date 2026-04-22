import type { HTMLAttributes, ReactNode } from "react";

type BadgeVariant = "solid" | "soft" | "outline" | "ghost";
type BadgeTone = "primary" | "secondary" | "neutral";
type BadgeSize = "sm" | "md" | "lg";
type BadgeRounded = "sm" | "md" | "full";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  variant?: BadgeVariant;
  tone?: BadgeTone;
  size?: BadgeSize;
  rounded?: BadgeRounded;
  showDot?: boolean;
  dotClassName?: string;
};

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: "px-2.5 py-1 text-[11px] tracking-[0.18em]",
  md: "px-3 py-1.5 text-xs tracking-[0.2em]",
  lg: "px-4 py-2 text-sm tracking-[0.22em]",
};

const roundedClasses: Record<BadgeRounded, string> = {
  sm: "rounded-md",
  md: "rounded-xl",
  full: "rounded-full",
};

const toneVariantClasses: Record<BadgeTone, Record<BadgeVariant, string>> = {
  primary: {
    solid:
      "border border-theme-primary bg-theme-primary text-theme-surface shadow-[0_8px_24px_rgba(var(--theme-shadow)/0.22)]",
    soft: "border border-theme-border bg-theme-glass text-theme-primary backdrop-blur-xl",
    outline:
      "border border-theme-primary bg-transparent text-theme-primary",
    ghost:
      "border border-transparent bg-transparent text-theme-primary",
  },
  secondary: {
    solid:
      "border border-theme-secondary bg-theme-secondary text-foreground shadow-[0_8px_24px_rgba(var(--theme-shadow)/0.18)]",
    soft: "border border-theme-border bg-theme-glass text-theme-secondary backdrop-blur-xl",
    outline:
      "border border-theme-secondary bg-transparent text-theme-secondary",
    ghost:
      "border border-transparent bg-transparent text-theme-secondary",
  },
  neutral: {
    solid:
      "border border-theme-border-strong bg-theme-glass-strong text-foreground backdrop-blur-xl shadow-[0_10px_30px_rgba(var(--theme-shadow)/0.24)]",
    soft:
      "border border-theme-border bg-theme-glass text-theme-text-muted backdrop-blur-xl",
    outline:
      "border border-theme-border-strong bg-transparent text-foreground",
    ghost:
      "border border-transparent bg-transparent text-theme-text-muted",
  },
};

export default function Badge({
  children,
  className,
  variant = "soft",
  tone = "primary",
  size = "md",
  rounded = "full",
  showDot = false,
  dotClassName,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center font-semibold uppercase leading-none whitespace-nowrap transition-colors duration-200",
        sizeClasses[size],
        roundedClasses[rounded],
        toneVariantClasses[tone][variant],
        className,
      )}
      {...props}
    >
      {showDot ? (
        <span
          aria-hidden="true"
          className={cn(
            "mr-2 inline-block h-2 w-2 rounded-full bg-theme-secondary shadow-[0_0_10px_rgba(234,88,12,0.7)]",
            dotClassName,
          )}
        />
      ) : null}
      {children}
    </span>
  );
}
