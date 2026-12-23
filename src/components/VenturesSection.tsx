"use client";

import { ArrowUpRight, Lightbulb } from "lucide-react";
import { VENTURE } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function VenturesSection() {
  const row1 = [...VENTURE.tickerImages, ...VENTURE.tickerImages];
  const row2 = [
    ...VENTURE.tickerImages.slice(2),
    ...VENTURE.tickerImages.slice(0, 2),
    ...VENTURE.tickerImages.slice(2),
    ...VENTURE.tickerImages.slice(0, 2),
  ];

  return (
    <section id="ventures" className="flex flex-col gap-[25px] py-8">
      <SectionHeading
        icon={<Lightbulb className="h-[19px] w-[19px]" strokeWidth={1.6} />}
        title="Ventures"
        description="Projects I'm currently building."
      />

      <a
        href={VENTURE.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-[238px] w-full flex-col justify-end overflow-hidden rounded-[10px] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-card)] px-[30px] pb-[28px] transition-colors hover:border-[var(--border-strong)]"
      >
        {/* Diagonal tilted background ticker grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[90px] -top-[165px] z-[1] flex w-[680px] rotate-[24deg] flex-col gap-[6px] opacity-90 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        >
          <div className="animate-marquee flex gap-[6px]" style={{ animationDuration: "36s" }}>
            {row1.map((src, idx) => (
              <div
                key={`r1-${src}-${idx}`}
                className="h-[158px] w-[224px] shrink-0 overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              >
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ))}
          </div>
          <div className="animate-marquee-reverse flex gap-[6px]" style={{ animationDuration: "40s" }}>
            {row2.map((src, idx) => (
              <div
                key={`r2-${src}-${idx}`}
                className="h-[158px] w-[224px] shrink-0 overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              >
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Gradient scrim so text stays ultra crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(52deg, var(--bg-card) 22%, color-mix(in srgb, var(--bg-card) 92%, transparent) 44%, color-mix(in srgb, var(--bg-card) 35%, transparent) 72%, transparent 100%)",
          }}
        />

        {/* Card Content */}
        <div className="relative z-[2] flex flex-col items-start gap-[10px]">
          <div className="flex items-center gap-[10px]">
            <div className="h-[25px] w-[25px] shrink-0 overflow-hidden rounded-[6px] shadow-[0_1px_1px_rgba(0,0,0,0.25)]">
              <img
                src={VENTURE.logo}
                alt={VENTURE.name}
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="text-[19px] font-medium leading-[1.3] text-[var(--text-primary)]">
              {VENTURE.name}
            </h3>
          </div>

          <p className="max-w-[300px] text-[13px] font-normal leading-[1.8] text-[var(--text-body)] opacity-70">
            {VENTURE.description}
          </p>

          {/* Subtle hover-reveal CTA matching reference opacity:0 default */}
          <div className="grid grid-rows-[0fr] transition-all duration-300 ease-out group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <span className="inline-flex items-center gap-1.5 pt-1 text-[12px] font-normal leading-[1.8] text-[var(--text-primary)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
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
