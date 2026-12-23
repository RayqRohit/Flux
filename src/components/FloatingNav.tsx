"use client";

import { useState, useEffect } from "react";
import {
  Home,
  Lightbulb,
  Copy,
  ShoppingBag,
  Heart,
  Layers,
  Sun,
  Moon,
  MousePointer2,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const ICON_CLASS = "h-[20px] w-[20px]";
const ICON_STROKE = 1.65;

const NAV_ITEMS = [
  { id: "home", label: "Home", Icon: Home },
  { id: "ventures", label: "Ventures", Icon: Lightbulb },
  { id: "services", label: "Services", Icon: Copy },
  { id: "products", label: "Products", Icon: ShoppingBag },
  { id: "testimonials", label: "Clients", Icon: Heart },
  { id: "stack", label: "Stack", Icon: Layers },
];

export function FloatingNav() {
  const [activeId, setActiveId] = useState("home");
  const [isDark, setIsDark] = useState(false);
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
    const root = document.documentElement;
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const stored = window.localStorage.getItem("flux-theme");
    const shouldBeDark = stored ? stored === "dark" : prefersDark;
    setIsDark(shouldBeDark);
    root.classList.toggle("dark", shouldBeDark);
    root.classList.toggle("light", !shouldBeDark);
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

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    const root = document.documentElement;
    root.classList.toggle("dark", next);
    root.classList.toggle("light", !next);
    window.localStorage.setItem("flux-theme", next ? "dark" : "light");
  };

  return (
    <nav
      aria-label="Floating navigation"
      className={`fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-[10px] transition-all duration-300 ${isVisible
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
        className="flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-[13px] border border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-body)] opacity-85 shadow-[0_8px_30px_var(--shadow-soft)] backdrop-blur-xl transition-all hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] hover:opacity-100"
      >
        {isDark ? (
          <Sun className={ICON_CLASS} strokeWidth={ICON_STROKE} />
        ) : (
          <Moon className={ICON_CLASS} strokeWidth={ICON_STROKE} />
        )}
      </button>

      {/* Center pill: 6 Section Icons */}
      <div className="flex h-[46px] items-center gap-[4px] rounded-[13px] border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-[8px] shadow-[0_8px_30px_var(--shadow-soft)] backdrop-blur-xl">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeId === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setActiveId(id)}
              aria-label={label}
              title={label}
              className={`group relative flex h-[34px] w-[38px] items-center justify-center rounded-[9px] transition-colors ${isActive
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-subtle)] hover:text-[var(--text-primary)]"
                }`}
            >
              <Icon className={ICON_CLASS} strokeWidth={ICON_STROKE} />
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                {label}
              </span>
            </a>
          );
        })}
      </div>

      {/* Right pill: Get Flux Cursor Icon */}
      <a
        href={PROFILE.getFluxUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get Flux Template"
        title="Get Flux"
        className="flex h-[46px] w-[46px] items-center justify-center rounded-[13px] border border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-body)] opacity-85 shadow-[0_8px_30px_var(--shadow-soft)] backdrop-blur-xl transition-all hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] hover:opacity-100"
      >
        <MousePointer2 className={ICON_CLASS} strokeWidth={ICON_STROKE} />
      </a>
    </nav>
  );
}
