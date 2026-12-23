"use client";

import { useState, useEffect } from "react";
import {
  Home,
  Rocket,
  Layers,
  ShoppingBag,
  MessageSquareQuote,
  Cpu,
  Sun,
  Moon,
  ArrowUpRight,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "ventures", label: "Ventures", icon: Rocket },
  { id: "services", label: "Services", icon: Layers },
  { id: "products", label: "Products", icon: ShoppingBag },
  { id: "testimonials", label: "Clients", icon: MessageSquareQuote },
  { id: "stack", label: "Stack", icon: Cpu },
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
      className={`fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-2 py-1.5 shadow-[0_8px_30px_var(--shadow-soft)] backdrop-blur-xl transition-all duration-300 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setActiveId(item.id)}
            aria-label={item.label}
            title={item.label}
            className={`group relative flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              isActive
                ? "bg-[var(--cta-bg)] text-[var(--cta-text)]"
                : "text-[var(--text-subtle)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Icon className="h-4 w-4" strokeWidth={1.8} />
            <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
              {item.label}
            </span>
          </a>
        );
      })}

      <div
        className="mx-1 h-5 w-px bg-[var(--border-subtle)]"
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Light mode" : "Dark mode"}
        className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-subtle)] transition-colors hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]"
      >
        {isDark ? (
          <Sun className="h-4 w-4" strokeWidth={1.8} />
        ) : (
          <Moon className="h-4 w-4" strokeWidth={1.8} />
        )}
      </button>

      <a
        href={PROFILE.getFluxUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get Flux Template"
        title="Get Flux"
        className="ml-0.5 hidden h-9 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-[12px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)] sm:inline-flex"
      >
        Get Flux
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </nav>
  );
}
