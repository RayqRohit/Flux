import type { ReactNode } from "react";

interface SectionHeadingProps {
  icon?: ReactNode;
  title: string;
  description: string;
}

export function SectionHeading({
  icon,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        {icon ? (
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]">
            {icon}
          </span>
        ) : null}
        <h2 className="text-[20px] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--text-primary)]">
          {title}
        </h2>
      </div>
      <p className="text-[14px] font-normal leading-[1.8] text-[var(--text-body)]">
        {description}
      </p>
    </div>
  );
}
