import type { ReactNode } from "react";

interface RollingTextProps {
  children: ReactNode;
  className?: string;
}

export function RollingText({ children, className = "" }: RollingTextProps) {
  return (
    <span className={`relative inline-flex flex-col overflow-hidden ${className}`}>
      <span className="inline-flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-flex translate-y-full items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}
