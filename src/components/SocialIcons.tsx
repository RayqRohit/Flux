import { PROFILE } from "@/data/portfolio";
import { Mail, Globe } from "lucide-react";

interface SocialIconsProps {
  className?: string;
}

export function SocialIcons({ className = "" }: SocialIconsProps) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <a
        href={`mailto:${PROFILE.email}`}
        aria-label="Send email"
        className="flex h-7 w-7 items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-subtle)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]"
      >
        <Mail className="h-3.5 w-3.5" strokeWidth={1.8} />
      </a>
      <a
        href="https://framerit.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Website"
        className="flex h-7 w-7 items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-subtle)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]"
      >
        <Globe className="h-3.5 w-3.5" strokeWidth={1.8} />
      </a>
      <a
        href={PROFILE.social.twitter}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow on X"
        className="flex h-7 w-7 items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[12px] font-medium leading-none text-[var(--text-subtle)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]"
      >
        𝕏
      </a>
    </div>
  );
}
