"use client";

import { ArrowUpRight } from "lucide-react";
import { VENTURE } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

function LightbulbIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth="16"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M88 232h80" />
      <path d="M78.7 167A79.5 79.5 0 0 1 48 104.5C47.8 61.1 82.7 25 126.1 24A80 80 0 0 1 177.2 167.2a24.3 24.3 0 0 0-9.2 19v6a8 8 0 0 1-8 8H96a8 8 0 0 1-8-8v-5.7a24.5 24.5 0 0 0-9.3-19.5Z" />
      <path d="M136.1 56.8A47.9 47.9 0 0 1 175.2 96" />
    </svg>
  );
}

export function VenturesSection() {
  const row1 = [...VENTURE.tickerImages, ...VENTURE.tickerImages];
  const row2 = [
    ...VENTURE.tickerImages.slice(2),
    ...VENTURE.tickerImages.slice(0, 2),
    ...VENTURE.tickerImages.slice(2),
    ...VENTURE.tickerImages.slice(0, 2),
  ];

  return (
    <section id="ventures" className="flex flex-col gap-[25px]">
      <SectionHeading
        icon={<LightbulbIcon />}
        title="Ventures"
        description="AI products & systems I'm currently building."
      />

      <a
        href={VENTURE.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-[395px] w-full flex-col justify-end overflow-hidden rounded-[10px] border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)] px-[26px] pb-[28px] transition-colors hover:border-[var(--text-secondary)] sm:h-[280px] sm:px-[30px] sm:pb-[34px] 2xl:h-[310px]"
      >
        {/* Diagonal tilted background ticker grid — crisp, no dark overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[140px] -top-[145px] z-[1] flex w-[680px] rotate-[16deg] flex-col gap-[6px] opacity-100 transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:-right-[65px] sm:-top-[185px] sm:rotate-[24deg]"
        >
          <div className="animate-marquee flex gap-[6px]" style={{ animationDuration: "36s" }}>
            {row1.map((src, idx) => (
              <div
                key={`r1-${src}-${idx}`}
                className="h-[160px] w-[228px] shrink-0 overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              >
                <img
                  src={src}
                  alt=""
                  width={1600}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ))}
          </div>
          <div className="animate-marquee-reverse flex gap-[6px]" style={{ animationDuration: "40s" }}>
            {row2.map((src, idx) => (
              <div
                key={`r2-${src}-${idx}`}
                className="h-[160px] w-[228px] shrink-0 overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              >
                <img
                  src={src}
                  alt=""
                  width={1600}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Card Content */}
        <div className="relative z-[2] flex flex-col items-start gap-[10px]">
          <div className="flex items-center gap-[10px]">
            <div className="h-[25px] w-[25px] shrink-0 overflow-hidden rounded-[6px] shadow-[0_1px_1px_rgba(0,0,0,0.25)] 2xl:h-[30px] 2xl:w-[30px]">
              <img
                src={VENTURE.logo}
                alt={VENTURE.name}
                width={256}
                height={256}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="text-[19px] font-medium leading-[1.3] text-[var(--text-primary)] 2xl:text-[22px]">
              {VENTURE.name}
            </h3>
          </div>

          <p className="max-w-[300px] text-[13px] font-normal leading-[1.8] text-[var(--text-body)] opacity-70 2xl:max-w-[360px] 2xl:text-[15px]">
            {VENTURE.description}
          </p>

          {/* Always visible on mobile, hover-reveal on desktop */}
          <div className="grid grid-rows-[1fr] transition-all duration-300 ease-out sm:grid-rows-[0fr] sm:group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <span className="inline-flex items-center gap-1.5 pt-1 text-[12px] font-normal leading-[1.8] text-[var(--text-primary)] opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                {VENTURE.ctaLabel}
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
          </div>
        </div>
      </a>
    </section>
  );
}
