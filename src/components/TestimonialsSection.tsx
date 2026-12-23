"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageSquareQuote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="flex flex-col gap-4">
      <SectionHeading
        icon={<MessageSquareQuote className="h-[19px] w-[19px]" strokeWidth={1.6} />}
        title="Happy Clients"
        description="Beautiful words from clients I've worked with."
      />

      <div className="flex flex-col gap-4 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="flex flex-col gap-4"
          >
            {/* User Header + Stars */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-[15px] font-medium leading-[1.3] text-[var(--text-primary)]">
                    {current.name}
                  </span>
                  <span className="text-[12px] text-[var(--text-muted)]">
                    {current.role}
                  </span>
                </div>
              </div>

              <div
                className="flex items-center gap-0.5"
                aria-label={`${current.rating} out of 5 stars`}
              >
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
            </div>

            {/* Quote */}
            <p className="min-h-[84px] text-[14px] leading-[1.8] text-[var(--text-body)]">
              &ldquo;{current.quote}&rdquo;
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Avatar Switcher + Arrows */}
        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View testimonial from ${item.name}`}
                  className={`group relative h-9 w-9 overflow-hidden rounded-[8px] border transition-all ${
                    isActive
                      ? "scale-105 border-[var(--text-primary)] opacity-100 ring-2 ring-[var(--text-primary)]/15"
                      : "border-[var(--border-subtle)] opacity-55 hover:opacity-90"
                  }`}
                >
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-8 w-8 items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-8 w-8 items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
