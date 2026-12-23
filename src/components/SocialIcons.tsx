import { PROFILE } from "@/data/portfolio";

interface SocialIconsProps {
  className?: string;
}

function FacebookIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth="16"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="128" cy="128" r="96" />
      <path d="M168 88h-16a24 24 0 0 0-24 24v112" />
      <line x1="96" y1="144" x2="160" y2="144" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.2 9.5 14.8 12l-4.6 2.5V9.5Z" />
    </svg>
  );
}

export function SocialIcons({ className = "" }: SocialIconsProps) {
  return (
    <div className={`flex items-center gap-[10px] ${className}`}>
      <a
        href={PROFILE.social.twitter}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="flex h-[20px] w-[20px] items-center justify-center text-[var(--text-primary)] opacity-80 transition-opacity hover:opacity-100"
      >
        <FacebookIcon />
      </a>
      <a
        href={PROFILE.social.twitter}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className="flex h-[20px] w-[20px] items-center justify-center text-[var(--text-primary)] opacity-80 transition-opacity hover:opacity-100"
      >
        <YoutubeIcon />
      </a>
      <a
        href={PROFILE.social.twitter}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow on X"
        className="flex h-[20px] w-[20px] items-center justify-center text-[16px] font-normal leading-none text-[var(--text-primary)] opacity-80 transition-opacity hover:opacity-100"
      >
        𝕏
      </a>
    </div>
  );
}
