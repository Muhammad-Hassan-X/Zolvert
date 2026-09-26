import type { SVGProps } from "react";

export type IconName =
  | "target"
  | "funnel"
  | "bolt"
  | "workflow"
  | "chart"
  | "check"
  | "arrow-right"
  | "star"
  | "menu"
  | "close"
  | "chevron-down"
  | "linkedin"
  | "x";

type IconProps = SVGProps<SVGSVGElement> & { name: IconName };

export function Icon({ name, ...props }: IconProps) {
  const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "target":
      return (
        <svg viewBox="0 0 24 24" {...stroke} {...props}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4.5" />
        </svg>
      );
    case "funnel":
      return (
        <svg viewBox="0 0 24 24" {...stroke} {...props}>
          <path d="M5 4h14l-5.5 7v7l-3-2.2V11L5 4z" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 24 24" {...stroke} {...props}>
          <path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11H12l1-9z" />
        </svg>
      );
    case "workflow":
      return (
        <svg viewBox="0 0 24 24" {...stroke} {...props}>
          <circle cx="5" cy="5" r="2" />
          <circle cx="19" cy="5" r="2" />
          <circle cx="12" cy="19" r="2" />
          <path d="M7 5h10M12 7.2V17M5 7v4a3 3 0 0 0 3 3h11" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 24 24" {...stroke} {...props}>
          <path d="M3 21h18" />
          <path d="M7 21v-5h4v5M13 21V8h4v13M19 21v-3" />
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 24 24" {...stroke} {...props}>
          <path d="M3.5 12.5 9.5 18.5 20.5 5.5" />
        </svg>
      );
    case "arrow-right":
      return (
        <svg viewBox="0 0 24 24" {...stroke} {...props}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
          <path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 17l-5.3 2.6 1-5.8-4.2-4.1 5.9-.9L12 3.5z" />
        </svg>
      );
    case "menu":
      return (
        <svg viewBox="0 0 24 24" {...stroke} {...props}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "close":
      return (
        <svg viewBox="0 0 24 24" {...stroke} {...props}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
    case "chevron-down":
      return (
        <svg viewBox="0 0 24 24" {...stroke} {...props}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
          <path d="M5.2 3.5A2.2 2.2 0 1 1 1 3.5a2.2 2.2 0 0 1 4.2 0zM1.5 8h4.5v14h-4.5V8zm8 0h4.3v1.9h.1c.6-1.2 2.1-2.4 4.4-2.4 4.7 0 5.6 3.1 5.6 7.1V22h-4.5v-6.4c0-1.5 0-3.5-2.2-3.5s-2.5 1.7-2.5 3.4V22H9.5V8z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
          <path d="M18.9 2H22l-7.6 8.7L23.2 22h-6.7l-5.1-6.7L5.6 22H2.4l8-9.2L1.4 2h6.9l4.7 6.2L18.9 2zm-1.2 18h1.9L6.5 4H4.4l13.3 16z" />
        </svg>
      );
  }
}