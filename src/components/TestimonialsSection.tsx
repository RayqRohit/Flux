"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

// Desktop: pl-[20px] + 22px half-avatar, 44px + 16px gap = 60px pitch
const POINTER_DESKTOP = [42, 102, 162, 222];
// Mobile: pl-[10px] + 19px half-avatar, 38px + 10px gap = 48px pitch
const POINTER_MOBILE = [29, 77, 125, 173];

function QuoteMarkIcon() {
  return (
    <svg
      width="46"
      height="46"
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
      className="text-[var(--text-primary)] opacity-[0.22]"
    >
      <path d="M116 72v88a48.05 48.05 0 0 1-48 48 8 8 0 0 1 0-16 32 32 0 0 0 32-32v-8H40a16 16 0 0 1-16-16V72a16 16 0 0 1 16-16h60a16 16 0 0 1 16 16Zm100-16h-60a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h60v8a32 32 0 0 1-32 32 8 8 0 0 0 0 16 48.05 48.05 0 0 0 48-48V72a16 16 0 0 0-16-16Z" />
    </svg>
  );
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const current = TESTIMONIALS[activeIndex];

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const pointerPositions = isMobile ? POINTER_MOBILE : POINTER_DESKTOP;

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="flex flex-col gap-[25px]">
      <SectionHeading
        icon={<Heart className="h-[20px] w-[20px]" strokeWidth={1.6} />}
        title="Happy Clients"
        description="Words from founders & teams I've helped scale."
      />

      <div className="flex flex-col gap-6">
        {/* Speech-Bubble Testimonial Card */}
        <div className="relative rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-[22px] py-[28px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex flex-col gap-[20px]"
            >
              {/* Header: Circular Avatar + Name/Role + Closing Quote Mark */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-[42px] w-[42px] shrink-0 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                    <img
                      src={current.avatar}
                      alt={current.name}
                      width={512}
                      height={512}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-[1px]">
                    <span className="text-[15px] font-medium leading-[1.3] text-[var(--text-primary)] 2xl:text-[17px]">
                      {current.name}
                    </span>
                    <span className="text-[12px] font-normal leading-[1.5] text-[var(--text-body)] opacity-70 2xl:text-[13.5px]">
                      {current.role}
                    </span>
                  </div>
                </div>

                <QuoteMarkIcon />
              </div>

              {/* Quote */}
              <p className="min-h-[120px] text-[14.5px] font-normal leading-[1.75] text-[var(--text-primary)] sm:text-[17.5px] sm:leading-[1.82] 2xl:text-[19.5px]">
                {current.quote}
              </p>

              {/* Muted Stars at bottom-left */}
              <div
                role="img"
                className="flex items-center gap-1"
                aria-label={`${current.rating} out of 5 stars`}
              >
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-[var(--text-primary)] text-[var(--text-primary)] opacity-30"
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Animated speech-bubble triangle pointer aligned to active avatar */}
          <motion.div
            aria-hidden="true"
            animate={{ left: pointerPositions[activeIndex] ?? pointerPositions[0] }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="absolute -bottom-[8px] h-[14px] w-[14px] -translate-x-1/2 rotate-45 border-b border-r border-[var(--border-subtle)] bg-[var(--bg-card)]"
          />
        </div>

        {/* Outside Below Card: 4 Circular Avatars + Bare Thin Arrows */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-[10px] pl-[10px] sm:gap-[16px] sm:pl-[20px]">
            {TESTIMONIALS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View testimonial from ${item.name}`}
                  className={`relative h-[38px] w-[38px] shrink-0 cursor-pointer overflow-hidden rounded-full transition-all duration-200 sm:h-[44px] sm:w-[44px] ${
                    isActive
                      ? "scale-100 opacity-100"
                      : "scale-95 opacity-40 hover:opacity-75"
                  }`}
                >
                  <img
                    src={item.avatar}
                    alt={item.name}
                    width={512}
                    height={512}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex cursor-pointer items-center justify-center p-1 text-[var(--text-primary)] opacity-75 transition-opacity hover:opacity-100"
            >
              <ArrowLeft className="h-[19px] w-[19px] sm:h-[22px] sm:w-[22px]" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex cursor-pointer items-center justify-center p-1 text-[var(--text-primary)] opacity-75 transition-opacity hover:opacity-100"
            >
              <ArrowRight className="h-[19px] w-[19px] sm:h-[22px] sm:w-[22px]" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
