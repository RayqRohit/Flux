"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, ArrowUpRight, Plus, Sparkles, Workflow } from "lucide-react";
import { PROFILE, SERVICES, type ServiceItem } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { RollingText } from "./RollingText";

function ServicesIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth="16"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="40" y="72" width="144" height="112" rx="12" />
      <path d="M88 72V56a12 12 0 0 1 12-12h104a12 12 0 0 1 12 12v88a12 12 0 0 1-12 12h-20" />
    </svg>
  );
}

function ServiceIcon({ id }: { id: string }) {
  if (id === "ai-workflow-audit") {
    return (
      <Workflow
        className="h-[24px] w-[24px] text-[var(--text-primary)] 2xl:h-[26px] 2xl:w-[26px]"
        strokeWidth={1.6}
        aria-hidden="true"
      />
    );
  }
  return (
    <Sparkles
      className="h-[24px] w-[24px] text-[var(--text-primary)] 2xl:h-[26px] 2xl:w-[26px]"
      strokeWidth={1.6}
      aria-hidden="true"
    />
  );
}

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedService) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedService(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedService]);

  return (
    <section id="services" className="flex flex-col gap-[25px]">
      <SectionHeading
        icon={<ServicesIcon />}
        title="Services I offer"
        description="Let's automate your operations or build your next AI product."
      />

      <div className="flex flex-col gap-[20px]">
        {SERVICES.map((service) => (
          <div
            key={service.id}
            className="relative flex flex-col gap-[22px] rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-[24px] py-[28px] transition-colors hover:border-[var(--border-strong)] sm:gap-[18px] sm:px-[22px] sm:py-[24px]"
          >
            {/* Top-right + More Info button */}
            <button
              type="button"
              onClick={() => setSelectedService(service)}
              className="group/btn absolute right-[14px] top-[14px] inline-flex cursor-pointer items-center rounded-[6px] bg-[var(--bg-card-hover)] px-3 py-1.5 text-[12px] font-medium text-[var(--text-body)] transition-colors hover:text-[var(--text-primary)]"
            >
              <RollingText>
                <span className="inline-flex items-center gap-1">
                  <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                  More Info
                </span>
              </RollingText>
            </button>

            {/* Service Icon */}
            <div className="pt-0.5">
              <ServiceIcon id={service.id} />
            </div>

            {/* Title + Price inline + Description */}
            <div className="flex flex-col gap-[12px] sm:gap-[8px]">
              <div className="flex flex-wrap items-center gap-[10px]">
                <h3 className="text-[18.5px] font-medium leading-[1.3] text-[var(--text-primary)] sm:text-[21px] 2xl:text-[23px]">
                  {service.title}
                </h3>
                <span className="inline-flex items-center rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-card-hover)] px-2.5 py-0.5 text-[12.5px] font-normal leading-[1.4] text-[var(--text-body)] sm:text-[13px] 2xl:text-[14px]">
                  {service.price}
                </span>
              </div>

              <p className="text-[14.5px] font-normal leading-[1.7] text-[var(--text-body)] sm:text-[15px] 2xl:text-[16px]">
                {service.description}
              </p>
            </div>

            {/* Side-by-side Action Buttons */}
            <div className="flex flex-wrap items-center gap-[10px] pt-0.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group/btn inline-flex h-[37px] items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card-hover)] px-4 text-[13.5px] font-normal text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] sm:h-[38px] sm:px-4.5 sm:text-[14px] 2xl:h-[42px] 2xl:px-5 2xl:text-[15px]"
              >
                <RollingText>Get Started</RollingText>
              </a>
              <a
                href={service.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex h-[37px] items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-transparent px-4 text-[13.5px] font-normal text-[var(--text-body)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:h-[38px] sm:px-4.5 sm:text-[14px] 2xl:h-[42px] 2xl:px-5 2xl:text-[15px]"
              >
                <RollingText>Book a Call</RollingText>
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
                  className="group/btn inline-flex items-center rounded-[7px] bg-[var(--cta-bg)] px-4 py-2 text-[13px] font-medium text-[var(--cta-text)] transition-opacity hover:opacity-90"
                >
                  <RollingText>
                    <span className="inline-flex items-center gap-1.5">
                      Book a Call
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </RollingText>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
