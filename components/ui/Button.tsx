import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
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

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type AnchorButtonProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> & { href: string };

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

export function Button(props: AnchorButtonProps | NativeButtonProps) {
  const { variant = "primary", size = "md", className, children, ...rest } = props as CommonProps & Record<string, unknown>;
  const classes = cn(baseClasses, variantClasses[variant], sizeClasses[size], className);

  if ("href" in props) {
    const { href, ...anchorRest } = props as AnchorButtonProps;
    return (
      <a href={href} className={classes} {...(anchorRest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as NonNullable<InteractiveRest>;
  return (
    <button className={classes} {...(buttonRest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}

type InteractiveRest = ButtonHTMLAttributes<HTMLButtonElement> & { children?: ReactNode };