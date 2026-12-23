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
    <div className="flex flex-col items-start gap-2.5 2xl:gap-3">
      {icon ? (
        <span className="origin-left text-[var(--text-primary)] opacity-90 2xl:scale-115">
          {icon}
        </span>
      ) : null}
      <div className="flex flex-col gap-1">
        <h2 className="text-[20px] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--text-primary)] 2xl:text-[23px]">
          {title}
        </h2>
        <p className="text-[14px] font-normal leading-[1.7] text-[var(--text-body)] 2xl:text-[15.5px]">
          {description}
        </p>
      </div>
    </div>
  );
}
