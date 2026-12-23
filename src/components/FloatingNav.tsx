"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { PROFILE } from "@/data/portfolio";

const THEME_EVENT = "flux-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

const SVG_PROPS = {
  width: 22,
  height: 22,
  viewBox: "0 0 256 256",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 16,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

function SunIcon() {
  return (
    <svg {...SVG_PROPS}>
      <circle cx="128" cy="128" r="56" />
      <line x1="128" y1="40" x2="128" y2="24" />
      <line x1="128" y1="232" x2="128" y2="216" />
      <line x1="65.77" y1="65.77" x2="54.46" y2="54.46" />
      <line x1="201.54" y1="201.54" x2="190.23" y2="190.23" />
      <line x1="40" y1="128" x2="24" y2="128" />
      <line x1="232" y1="128" x2="216" y2="128" />
      <line x1="65.77" y1="190.23" x2="54.46" y2="201.54" />
      <line x1="201.54" y1="54.46" x2="190.23" y2="65.77" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg {...SVG_PROPS}>
      <path d="M210.69 158.18A96.78 96.78 0 0 1 192 160a96.08 96.08 0 0 1-96-96 96.78 96.78 0 0 1 1.82-18.69A8 8 0 0 0 88.24 35.8a96 96 0 1 0 131.96 131.96 8 8 0 0 0-9.51-9.58Z" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg {...SVG_PROPS}>
      <path d="M152 208v-48a8 8 0 0 0-8-8h-32a8 8 0 0 0-8 8v48a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8v-92.46a8 8 0 0 1 2.62-5.92l80-72.73a8 8 0 0 1 10.76 0l80 72.73a8 8 0 0 1 2.62 5.92V208a8 8 0 0 1-8 8h-48a8 8 0 0 1-8-8Z" />
    </svg>
  );
}

function LightbulbIcon() {
  return (
    <svg {...SVG_PROPS}>
      <path d="M88 232h80" />
      <path d="M78.7 167A79.5 79.5 0 0 1 48 104.5C47.8 61.1 82.7 25 126.1 24A80 80 0 0 1 177.2 167.2a24.3 24.3 0 0 0-9.2 19v6a8 8 0 0 1-8 8H96a8 8 0 0 1-8-8v-5.7a24.5 24.5 0 0 0-9.3-19.5Z" />
      <path d="M136.1 56.8A47.9 47.9 0 0 1 175.2 96" />
    </svg>
  );
}

function BrowsersIcon() {
  return (
    <svg {...SVG_PROPS}>
      <rect x="32" y="80" width="160" height="128" rx="8" />
      <path d="M64 80V56a8 8 0 0 1 8-8h144a8 8 0 0 1 8 8v112a8 8 0 0 1-8 8h-24" />
      <line x1="32" y1="112" x2="192" y2="112" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg {...SVG_PROPS}>
      <rect x="32" y="48" width="192" height="160" rx="8" />
      <path d="M168 88a40 40 0 0 1-80 0" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg {...SVG_PROPS}>
      <path d="M128 224s-96-54.35-96-122a54 54 0 0 1 96-34.18A54 54 0 0 1 224 102c0 67.65-96 122-96 122Z" />
    </svg>
  );
}

function StackIcon() {
  return (
    <svg {...SVG_PROPS}>
      <polygon points="128 32 32 80 128 128 224 80 128 32" />
      <polyline points="32 128 128 176 224 128" />
      <polyline points="32 176 128 224 224 176" />
    </svg>
  );
}

function CursorIcon() {
  return (
    <svg {...SVG_PROPS}>
      <path d="M162.35 138.35 210.42 120.73a8 8 0 0 0 .25-14.95L50.85 41.85a8 8 0 0 0-10.44 10.44l63.93 159.82a8 8 0 0 0 14.95-.25l17.62-48.07 49.49 49.49a8 8 0 0 0 11.31 0l14.15-14.15a8 8 0 0 0 0-11.31Z" />
    </svg>
  );
}

const NAV_ITEMS = [
  { id: "home", label: "Home", Icon: HomeIcon },
  { id: "ventures", label: "Ventures", Icon: LightbulbIcon },
  { id: "services", label: "Services", Icon: BrowsersIcon },
  { id: "products", label: "Products", Icon: BagIcon },
  { id: "testimonials", label: "Clients", Icon: HeartIcon },
  { id: "stack", label: "Stack", Icon: StackIcon },
];

const SECTION_TITLES: Record<string, string> = {
  home: "Marcus Vance | AI & SaaS",
  ventures: "Ventures | Marcus Vance",
  services: "Services | Marcus Vance",
  products: "Products | Marcus Vance",
  testimonials: "Clients | Marcus Vance",
  stack: "Tech Stack | Marcus Vance",
};

export function FloatingNav() {
  const [activeId, setActiveId] = useState("home");
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.title = SECTION_TITLES[activeId] ?? "Marcus Vance | AI & SaaS";
  }, [activeId]);

  const toggleTheme = () => {
    const next = !isDark;
    const root = document.documentElement;
    root.classList.toggle("dark", next);
    root.classList.toggle("light", !next);
    window.localStorage.setItem("flux-theme", next ? "dark" : "light");
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <nav
      aria-label="Floating navigation"
      className={`fixed bottom-4 left-1/2 z-40 flex max-w-[calc(100vw-16px)] -translate-x-1/2 items-center gap-[6px] transition-all duration-300 sm:bottom-5 sm:gap-[10px] 2xl:bottom-7 2xl:gap-[12px] min-[1920px]:gap-[14px] ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* Left pill: Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Light mode" : "Dark mode"}
        className="flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-body)] opacity-85 shadow-[0_8px_30px_var(--shadow-soft)] backdrop-blur-xl transition-all hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] hover:opacity-100 sm:h-[48px] sm:w-[48px] sm:rounded-[13px] 2xl:h-[58px] 2xl:w-[58px] 2xl:rounded-[15px] min-[1920px]:h-[62px] min-[1920px]:w-[62px]"
      >
        <span className="scale-[0.86] sm:scale-100 2xl:scale-[1.18] min-[1920px]:scale-[1.25]">
          {isDark ? <SunIcon /> : <MoonIcon />}
        </span>
      </button>

      {/* Center pill: 6 Section Icons */}
      <div className="flex h-[42px] items-center gap-[2px] rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-[6px] shadow-[0_8px_30px_var(--shadow-soft)] backdrop-blur-xl sm:h-[48px] sm:gap-[4px] sm:rounded-[13px] sm:px-[8px] 2xl:h-[58px] 2xl:gap-[10px] 2xl:rounded-[15px] 2xl:px-[14px] min-[1920px]:h-[62px] min-[1920px]:gap-[12px] min-[1920px]:px-[16px]">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeId === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setActiveId(id)}
              aria-label={label}
              title={label}
              className={`group relative flex h-[32px] w-[32px] items-center justify-center rounded-[9px] transition-colors sm:h-[36px] sm:w-[40px] 2xl:h-[46px] 2xl:w-[52px] min-[1920px]:w-[58px] ${
                isActive
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-subtle)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="scale-[0.86] sm:scale-100 2xl:scale-[1.18] min-[1920px]:scale-[1.25]">
                <Icon />
              </span>
              <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[12.5px] font-medium text-[var(--text-primary)] opacity-0 shadow-sm transition-opacity group-hover:opacity-100 2xl:text-[13.5px]">
                {label}
              </span>
            </a>
          );
        })}
      </div>

      {/* Right pill: Book a Call Cursor Icon */}
      <a
        href={PROFILE.getFluxUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book a Discovery Call"
        title="Book a Call"
        className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-body)] opacity-85 shadow-[0_8px_30px_var(--shadow-soft)] backdrop-blur-xl transition-all hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] hover:opacity-100 sm:h-[48px] sm:w-[48px] sm:rounded-[13px] 2xl:h-[58px] 2xl:w-[58px] 2xl:rounded-[15px] min-[1920px]:h-[62px] min-[1920px]:w-[62px]"
      >
        <span className="scale-[0.86] sm:scale-100 2xl:scale-[1.18] min-[1920px]:scale-[1.25]">
          <CursorIcon />
        </span>
      </a>
    </nav>
  );
}
