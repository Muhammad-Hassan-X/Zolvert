import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "light";
type Size = "md" | "lg";

const baseClasses =
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-base font-medium transition-[background-color,color,border-color,transform] duration-150 ease-brand disabled:pointer-events-none disabled:opacity-50";

const variantClasses: Record<Variant, string> = {
  primary: "bg-ink text-canvas hover:bg-body",
  secondary: "border border-hairline-strong bg-transparent text-ink hover:border-ink",
  ghost: "bg-transparent text-ink underline-offset-4 hover:underline",
  // For dark system bands.
  light: "bg-on-system text-ink hover:bg-surface",
};

const sizeClasses: Record<Size, string> = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-12 px-6 text-[16px]",
};

type SharedProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type AnchorProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> & { href: string };

type NativeProps = SharedProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

type MergedProps = AnchorProps & NativeProps;

/** Primary buttons get a subtle magnetic pull on desktop pointers (see MotionEffects). */
export function Button(props: AnchorProps | NativeProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    href,
    ...rest
  } = props as MergedProps;
  const classes = cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
  const magnetic = variant === "primary" || variant === "light" ? { "data-magnetic": "" } : {};

  if (href) {
    return (
      <a href={href} className={classes} {...magnetic} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...magnetic} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
