import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** Supporting paragraph shown to the right of the title on wide screens. */
  sub?: ReactNode;
  /** Element (e.g. a link) shown to the right of the title instead of `sub`. */
  action?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-term-fg-muted",
        className
      )}
    >
      <span aria-hidden="true" className="h-px w-6 bg-term-accent" />
      {children}
    </div>
  );
}

export default function SectionHeading({
  eyebrow,
  title,
  sub,
  action,
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 grid grid-cols-1 items-end gap-6 md:grid-cols-[1fr_auto] md:gap-16",
        className
      )}
    >
      <div>
        <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
        <Tag className="m-0 font-display text-[36px] font-semibold leading-[1.05] tracking-[-0.035em] text-term-fg md:text-[48px]">
          {title}
        </Tag>
      </div>
      {sub && (
        <p className="m-0 max-w-[440px] text-[15px] leading-[1.65] text-term-fg-muted">
          {sub}
        </p>
      )}
      {action}
    </div>
  );
}
