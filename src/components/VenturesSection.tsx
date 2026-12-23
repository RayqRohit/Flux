"use client";

import { ArrowUpRight, Rocket } from "lucide-react";
import { VENTURE } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function VenturesSection() {
  const repeatedImages = [...VENTURE.tickerImages, ...VENTURE.tickerImages];

  return (
    <section id="ventures" className="flex flex-col gap-4">
      <SectionHeading
        icon={<Rocket className="h-3.5 w-3.5" strokeWidth={1.8} />}
        title="Ventures"
        description="Projects I'm currently building."
      />

      <div className="overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)]">
        <div className="flex flex-col gap-4 p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <img
                  src={VENTURE.logo}
                  alt={VENTURE.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-[19px] font-medium leading-[1.3] text-[var(--text-primary)]">
                  {VENTURE.name}
                </h3>
                <p className="max-w-[360px] text-[14px] leading-[1.6] text-[var(--text-body)]">
                  {VENTURE.description}
                </p>
              </div>
            </div>
          </div>

          <div>
            <a
              href={VENTURE.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[7px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-card-hover)]"
            >
              {VENTURE.ctaLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Infinite Marquee Ticker */}
        <div className="relative w-full overflow-hidden border-t border-[var(--border-subtle)] py-3.5">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[var(--bg-card)] to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[var(--bg-card)] to-transparent"
            aria-hidden="true"
          />
          <div className="animate-marquee flex gap-3">
            {repeatedImages.map((src, idx) => (
              <div
                key={`${src}-${idx}`}
                className="h-[104px] w-[148px] shrink-0 overflow-hidden rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              >
                <img
                  src={src}
                  alt={`FramerIt template preview ${(idx % VENTURE.tickerImages.length) + 1}`}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
