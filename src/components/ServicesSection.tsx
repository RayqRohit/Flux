"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, ArrowUpRight, Plus, Sparkles, Workflow } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/portfolio";
import { useModalLock } from "@/hooks/useModalLock";
import { SectionHeading } from "./SectionHeading";
import { RollingText } from "./RollingText";

function HandWaveIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth="18"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="text-[var(--text-primary)]"
    >
      <path d="M98 62.6 86 41.8a20 20 0 0 1 34.6-20l30 52" />
      <path d="M74.4 97.6 54.8 63.8a20 20 0 0 1 34.6-20l26.6 46" />
      <path d="M126 112.4 102 70.8" />
      <path d="M59.4 139.6 38.6 103.6a20 20 0 0 1 34.6-20l22.4 38.8" />
      <path d="M163 118a20 20 0 0 1 34.6-20l20.8 36c21.8 37.8 9.2 86-28.4 107.6s-85.8 9.2-107.6-28.4l-23-39.8" />
      <path d="M192 52a56 56 0 0 1 28 32" />
      <path d="M78 214a56 56 0 0 1-30-26" />
    </svg>
  );
}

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
  const [getStartedService, setGetStartedService] =
    useState<ServiceItem | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success"
  >("idle");
  const submitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearSubmitTimer = useCallback(() => {
    if (submitTimerRef.current) {
      clearTimeout(submitTimerRef.current);
      submitTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearSubmitTimer, [clearSubmitTimer]);

  const closeAll = useCallback(() => {
    clearSubmitTimer();
    setSelectedService(null);
    setGetStartedService(null);
    setSubmitState("idle");
  }, [clearSubmitTimer]);

  useModalLock(Boolean(selectedService || getStartedService), closeAll);

  const openGetStarted = (service: ServiceItem) => {
    clearSubmitTimer();
    setFormData({ name: "", email: "", message: "" });
    setSubmitState("idle");
    setGetStartedService(service);
  };

  const handleGetStartedSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitState !== "idle") return;
    setSubmitState("submitting");
    clearSubmitTimer();
    submitTimerRef.current = setTimeout(() => {
      setSubmitState("success");
    }, 550);
  };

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
              <button
                type="button"
                onClick={() => openGetStarted(service)}
                className="group/btn inline-flex h-[37px] cursor-pointer items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card-hover)] px-4 text-[13.5px] font-normal text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] sm:h-[38px] sm:px-4.5 sm:text-[14px] 2xl:h-[42px] 2xl:px-5 2xl:text-[15px]"
              >
                <RollingText>Get Started</RollingText>
              </button>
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

      {/* Get Started Contact Form Modal */}
      <AnimatePresence>
        {getStartedService && (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAll}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[460px] rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={closeAll}
                aria-label="Close contact form"
                className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-subtle)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>

              <div className="mb-4">
                <HandWaveIcon />
              </div>

              <h3 className="text-[20px] font-medium leading-[1.3] text-[var(--text-primary)]">
                {getStartedService.title}
              </h3>
              <p className="mt-2 max-w-[360px] text-[14px] leading-[1.65] text-[var(--text-body)]">
                Fill in the form below, and I&apos;ll reach out to you as soon
                as humanly possible.
              </p>

              <div className="mt-5">
                <AnimatePresence mode="wait">
                  {submitState === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 22,
                        delay: 0.08,
                      }}
                      className="flex min-h-[238px] flex-col items-center justify-center"
                    >
                      <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[var(--cta-bg)] text-[var(--cta-text)] shadow-lg">
                        <Check className="h-6 w-6" strokeWidth={2.6} />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleGetStartedSubmit}
                      className="flex flex-col gap-3"
                    >
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          required
                          placeholder="Name"
                          aria-label="Name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                          className="h-[42px] w-full rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                        />
                        <input
                          type="email"
                          required
                          placeholder="Email"
                          aria-label="Email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          className="h-[42px] w-full rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                        />
                      </div>

                      <textarea
                        required
                        rows={5}
                        placeholder="Message"
                        aria-label="Message"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                        className="min-h-[130px] w-full resize-y rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                      />

                      <button
                        type="submit"
                        disabled={submitState === "submitting"}
                        className="mt-0.5 inline-flex h-[44px] w-full cursor-pointer items-center justify-center rounded-[8px] bg-[var(--cta-bg)] text-[14px] font-medium text-[var(--cta-text)] transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-75"
                      >
                        {submitState === "submitting"
                          ? "Sending..."
                          : "Send Message"}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Service More Info Overlay */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            data-lenis-prevent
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
