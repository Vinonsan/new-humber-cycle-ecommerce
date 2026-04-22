import {
  cloneElement,
  isValidElement,
  type ButtonHTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";

type ButtonVariant = "solid" | "soft" | "outline" | "ghost";
type ButtonTone = "primary" | "secondary" | "neutral";
type ButtonSize = "sm" | "md" | "lg";
type ButtonRounded = "md" | "lg" | "full";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: ButtonSize;
  rounded?: ButtonRounded;
  asChild?: boolean;
  iconOnly?: boolean;
};

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-7 text-base",
};

const roundedClasses: Record<ButtonRounded, string> = {
  md: "rounded-xl",
  lg: "rounded-2xl",
  full: "rounded-full",
};

const iconOnlySizeClasses: Record<ButtonSize, string> = {
  sm: "h-11 w-11 p-0",
  md: "h-12 w-12 p-0",
  lg: "h-14 w-14 p-0",
};

const toneVariantClasses: Record<ButtonTone, Record<ButtonVariant, string>> = {
  primary: {
    solid:
      "border border-theme-primary bg-theme-primary text-theme-surface shadow-[0_14px_34px_rgba(var(--theme-shadow)/0.22)] hover:border-theme-primary-strong hover:bg-theme-primary-strong",
    soft: "border border-theme-border bg-theme-glass text-theme-primary backdrop-blur-xl hover:bg-theme-glass-strong",
    outline:
      "border border-theme-primary bg-transparent text-theme-primary hover:bg-theme-glass",
    ghost:
      "border border-transparent bg-transparent text-theme-primary hover:bg-theme-glass",
  },
  secondary: {
    solid:
      "border border-theme-secondary bg-theme-secondary text-white shadow-[0_14px_34px_rgba(var(--theme-shadow)/0.18)] hover:opacity-90",
    soft: "border border-theme-border bg-theme-glass text-theme-secondary backdrop-blur-xl hover:bg-theme-glass-strong",
    outline:
      "border border-theme-secondary bg-transparent text-theme-secondary hover:bg-theme-glass",
    ghost:
      "border border-transparent bg-transparent text-theme-secondary hover:bg-theme-glass",
  },
  neutral: {
    solid:
      "border border-theme-border-strong bg-theme-glass-strong text-foreground backdrop-blur-xl shadow-[0_18px_42px_rgba(var(--theme-shadow)/0.28)] hover:bg-theme-glass",
    soft: "border border-theme-border bg-theme-glass text-theme-text-muted backdrop-blur-xl hover:bg-theme-glass-strong",
    outline:
      "border border-theme-border-strong bg-transparent text-foreground hover:bg-theme-glass",
    ghost:
      "border border-transparent bg-transparent text-theme-text-muted hover:bg-theme-glass",
  },
};

export default function Button({
  children,
  className,
  variant = "solid",
  tone = "primary",
  size = "md",
  rounded = "full",
  asChild = false,
  iconOnly = false,
  type = "button",
  disabled,
  ...props
}: ButtonProps) {
  const buttonClassName = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold uppercase tracking-[0.18em] transition-all duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
    iconOnly ? iconOnlySizeClasses[size] : sizeClasses[size],
    roundedClasses[rounded],
    toneVariantClasses[tone][variant],
    className,
  );

  if (asChild) {
    if (!isValidElement(children)) {
      return null;
    }

    const child = children as ReactElement<{ className?: string }>;

    return cloneElement(child, {
      ...props,
      className: cn(buttonClassName, child.props.className),
    });
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={buttonClassName}
      {...props}
    >
      {children}
    </button>
  );
}
