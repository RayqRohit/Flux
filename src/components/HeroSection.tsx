"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Briefcase, X, Mail } from "lucide-react";
import { PROFILE, LATEST_WORK_SLIDES } from "@/data/portfolio";
import { SocialIcons } from "./SocialIcons";
import { Divider } from "./Divider";
import { SectionHeading } from "./SectionHeading";

export function HeroSection() {
  const [isBioHovered, setIsBioHovered] = useState(false);
  const [isBioOpen, setIsBioOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % LATEST_WORK_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide(
      (prev) => (prev - 1 + LATEST_WORK_SLIDES.length) % LATEST_WORK_SLIDES.length
    );
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 4500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  useEffect(() => {
    if (!isBioOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsBioOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isBioOpen]);

  return (
    <section id="home" className="flex flex-col gap-7 pt-10 sm:pt-14">
      {/* Top Row: User Info + Availability & Socials */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => setIsBioOpen(true)}
          onMouseEnter={() => setIsBioHovered(true)}
          onMouseLeave={() => setIsBioHovered(false)}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)]">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[15px] font-medium leading-[1.3] text-[var(--text-primary)]">
              {PROFILE.name}
            </span>
            <div className="relative h-[21px] overflow-hidden">
              <span
                className={`block text-[12px] font-light leading-[1.8] text-[var(--text-muted)] transition-all duration-200 ${
                  isBioHovered ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
                }`}
              >
                {PROFILE.tagline}
              </span>
              <span
                className={`block text-[12px] font-normal leading-[1.8] text-[var(--text-primary)] transition-all duration-200 ${
                  isBioHovered ? "-translate-y-full opacity-100" : "translate-y-0 opacity-0"
                }`}
              >
                {PROFILE.bioPrompt}
              </span>
            </div>
          </div>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-[13px] leading-[1.4] text-[var(--text-body)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="whitespace-nowrap">
              ✌️ {PROFILE.availability}
            </span>
          </div>
          <SocialIcons />
        </div>
      </div>

      {/* Main Heading & Description */}
      <div className="flex flex-col gap-4">
        <h1 className="text-[24px] font-medium leading-[1.3] tracking-[-0.025em] sm:text-[28px]">
          <span className="block text-[var(--text-primary)]">
            {PROFILE.headlinePrimary}
          </span>
          <span className="block text-[var(--text-secondary)]">
            {PROFILE.headlineSecondary}
          </span>
        </h1>
        <p className="text-[14px] font-normal leading-[1.8] text-[var(--text-body)]">
          {PROFILE.description}
        </p>

        {/* Keyboard Shortcut + Get In Touch */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-1.5 text-[13px] text-[var(--text-subtle)]">
            <span>Press</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-card)] text-[11px] font-semibold text-[var(--text-primary)] shadow-[0_1px_0_var(--border-strong)] transition-transform hover:-translate-y-0.5"
              title="Press S to send email"
            >
              S
            </a>
            <span>anytime to send me an email</span>
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-[7px] border border-[var(--border-subtle)] bg-[var(--cta-bg)] px-3.5 py-2 text-[13px] font-medium text-[var(--cta-text)] transition-opacity hover:opacity-85"
          >
            <Mail className="h-3.5 w-3.5" strokeWidth={2} />
            Get In Touch
          </a>
        </div>
      </div>

      <Divider />

      {/* Latest Work Slideshow */}
      <div className="flex flex-col gap-4">
        <SectionHeading
          icon={<Briefcase className="h-3.5 w-3.5" strokeWidth={1.8} />}
          title="Latest Work"
          description="Some of the recent websites I've worked on."
        />

        <div
          className="group relative aspect-[16/11] w-full overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={LATEST_WORK_SLIDES[currentSlide].src}
              src={LATEST_WORK_SLIDES[currentSlide].src}
              alt={LATEST_WORK_SLIDES[currentSlide].alt}
              initial={{ opacity: 0.4, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.4, scale: 0.99 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous work slide"
            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-all hover:bg-black/75 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next work slide"
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-all hover:bg-black/75 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Pagination Dots */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1.5 backdrop-blur-md">
            {LATEST_WORK_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentSlide
                    ? "w-4 bg-white"
                    : "w-1.5 bg-white/45 hover:bg-white/75"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bio Modal */}
      <AnimatePresence>
        {isBioOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsBioOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[460px] rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsBioOpen(false)}
                aria-label="Close bio"
                className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-subtle)] transition-colors hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>

              <div className="mb-4 flex items-center gap-3">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-12 w-12 rounded-[10px] border border-[var(--border-subtle)] object-cover"
                />
                <div>
                  <h3 className="text-[16px] font-medium text-[var(--text-primary)]">
                    {PROFILE.name}
                  </h3>
                  <p className="text-[12px] text-[var(--text-muted)]">
                    {PROFILE.tagline}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {PROFILE.bio.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[14px] leading-[1.7] text-[var(--text-body)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
