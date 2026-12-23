import { PROFILE } from "@/data/portfolio";

interface SocialIconsProps {
  className?: string;
}

function FacebookIcon() {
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
      <circle cx="12" cy="12" r="9" />
      <path d="M13.5 8.8h1.5V6.5h-1.8c-1.7 0-2.6 1-2.6 2.6v1.2H9v2.3h1.6V17.5h2.4v-4.9h1.8l.3-2.3H13V9.3c0-.3.1-.5.5-.5Z" />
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
