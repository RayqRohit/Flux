"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Info, Check, X, ArrowUpRight } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedService(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedService]);

  return (
    <section id="services" className="flex flex-col gap-4">
      <SectionHeading
        icon={<Layers className="h-[19px] w-[19px]" strokeWidth={1.6} />}
        title="Services I offer"
        description="Let's work together on your next amazing website."
      />

      <div className="flex flex-col gap-3">
        {SERVICES.map((service) => (
          <div
            key={service.id}
            className="flex flex-col gap-4 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 transition-colors hover:border-[var(--border-strong)]"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[19px] font-medium leading-[1.3] text-[var(--text-primary)]">
                  {service.title}
                </h3>
                <span className="inline-flex w-fit items-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--text-body)]">
                  {service.price}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(service)}
                className="inline-flex items-center gap-1.5 rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--text-body)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Info className="h-3.5 w-3.5" />
                More Info
              </button>
            </div>

            <p className="text-[14px] leading-[1.7] text-[var(--text-body)]">
              {service.description}
            </p>

            <div>
              <a
                href={service.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex h-9 w-[132px] items-center justify-center overflow-hidden rounded-[7px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--cta-bg)] hover:text-[var(--cta-text)]"
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-7">
                  Get Started
                </span>
                <span className="absolute inline-flex translate-y-7 items-center gap-1 transition-transform duration-200 group-hover:translate-y-0">
                  Book a Call
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Service More Info Overlay */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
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
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-subtle)] transition-colors hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>

              <span className="inline-flex items-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--text-body)]">
                {selectedService.price}
              </span>
              <h3 className="mt-2.5 text-[20px] font-medium text-[var(--text-primary)]">
                {selectedService.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.7] text-[var(--text-body)]">
                {selectedService.description}
              </p>

              <ul className="mt-4 flex flex-col gap-2.5">
                {selectedService.details.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13px] leading-[1.6] text-[var(--text-body)]"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--cta-bg)] text-[var(--cta-text)]">
                      <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex justify-end">
                <a
                  href={selectedService.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[7px] bg-[var(--cta-bg)] px-4 py-2 text-[13px] font-medium text-[var(--cta-text)] transition-opacity hover:opacity-85"
                >
                  Book a Call
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
