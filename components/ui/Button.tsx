import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";

const baseClasses =
  "inline-flex h-10 select-none items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-colors duration-200";

const variantClasses: Record<Variant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-active",
  secondary:
    "border border-hairline bg-canvas text-ink hover:bg-surface-soft active:bg-surface-soft",
  ghost: "bg-transparent text-ink hover:text-muted",
};

const sizeClasses: Record<Size, string> = {
  md: "h-10 px-5",
  sm: "h-9 px-4",
};

type SharedProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type AnchorProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> & { href: string };

type NativeProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

type MergedProps = AnchorProps & NativeProps;

export function Button(props: AnchorProps | NativeProps) {
  const { variant = "primary", size = "md", className, children, href, ...rest } = props as MergedProps;
  const classes = cn(baseClasses, variantClasses[variant], sizeClasses[size], className);

  if (href) {
    return (
      <a href={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}