"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { SocialIcons } from "./SocialIcons";
import { Divider } from "./Divider";
import { SectionHeading } from "./SectionHeading";
import { LatestWorkSlideshow } from "./LatestWorkSlideshow";
import { RollingText } from "./RollingText";

export function HeroSection() {
  const [isBioHovered, setIsBioHovered] = useState(false);
  const [showBioPrompt, setShowBioPrompt] = useState(false);
  const [isBioOpen, setIsBioOpen] = useState(false);

  // Automatically alternate tagline and bio prompt smoothly
  useEffect(() => {
    const timer = setInterval(() => {
      setShowBioPrompt((prev) => !prev);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  const showingPrompt = isBioHovered || showBioPrompt;

  useEffect(() => {
    if (!isBioOpen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsBioOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isBioOpen]);

  return (
    <section id="home" className="flex flex-col gap-[55px] pt-12 sm:pt-[58px] 2xl:pt-[76px]">
      {/* Top Row: User Info + Availability & Socials */}
      <div className="flex flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsBioOpen(true)}
          onMouseEnter={() => setIsBioHovered(true)}
          onMouseLeave={() => setIsBioHovered(false)}
          className="group flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left focus:outline-none"
        >
          <div className="relative h-[45px] w-[45px] shrink-0 2xl:h-[52px] 2xl:w-[52px]">
            <div className="h-full w-full overflow-hidden rounded-full bg-[var(--bg-card)]">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                width={512}
                height={512}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-[2px] -left-[5px] text-[20px] leading-none transition-all duration-200 ${isBioHovered
                ? "scale-100 rotate-0 opacity-100"
                : "scale-[0.8] -rotate-[32deg] opacity-0"
                }`}
            >
              ✌️
            </span>
          </div>
          <div className="flex h-[41px] min-w-0 flex-1 flex-col justify-center 2xl:h-[48px]">
            <span className="truncate text-[16px] font-normal leading-[1.2] text-[var(--text-primary)] 2xl:text-[18px]">
              {PROFILE.name}
            </span>
            <div className="relative h-[21px] w-full overflow-hidden 2xl:h-[23px]">
              <span
                className={`absolute inset-0 flex items-center truncate text-[11.5px] font-light leading-none text-[var(--text-muted)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[12px] 2xl:text-[13px] ${showingPrompt
                  ? "-translate-y-full opacity-0"
                  : "translate-y-0 opacity-100"
                  }`}
              >
                {PROFILE.tagline}
              </span>
              <span
                className={`absolute inset-0 flex items-center truncate text-[11.5px] font-light leading-none text-[var(--text-muted)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[12px] 2xl:text-[13px] ${showingPrompt
                  ? "translate-y-0 opacity-100"
                  : "translate-y-full opacity-0"
                  }`}
              >
                {PROFILE.bioPrompt}
              </span>
            </div>
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-[10px]">
          <div className="hidden items-center gap-[10px] text-[13px] font-normal leading-[1.8] text-[var(--text-body)] sm:flex 2xl:text-[14.5px]">
            <span className="inline-flex h-[7px] w-[7px] rounded-full bg-[#09b858]" />
            <span className="whitespace-nowrap">{PROFILE.availability}</span>
          </div>
          <span
            className="hidden h-[20px] w-px bg-[var(--border-subtle)] sm:block"
            aria-hidden="true"
          />
          <SocialIcons />
        </div>
      </div>

      {/* Main Heading & Description */}
      <div className="flex flex-col gap-[25px]">
        <div className="flex flex-col gap-[15px] 2xl:gap-[18px]">
          <h1 className="flex flex-col gap-[2px] text-[20px] font-medium leading-[1.3] tracking-normal sm:text-[28px] 2xl:text-[34px]">
            <span className="block text-[var(--text-primary)]">
              {PROFILE.headlinePrimary}
            </span>
            <span className="block text-[var(--text-secondary)] sm:whitespace-nowrap">
              {PROFILE.headlineSecondary}
            </span>
          </h1>
          <p className="text-[14px] font-normal leading-[1.8] text-[var(--text-body)] sm:text-[15px] 2xl:text-[17px]">
            {PROFILE.description}
          </p>
        </div>

        {/* Keyboard Shortcut (desktop only) + Get In Touch (mobile only) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="hidden items-center gap-[7px] text-[13px] font-normal leading-[1.8] text-[var(--text-body)] sm:flex sm:text-[14px] 2xl:text-[15px]">
            <span>Press</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex h-[28px] min-w-[28px] items-center justify-center rounded-[6px] border border-[var(--bg-surface-border)] bg-[var(--bg-card-hover)] px-[9px] text-[13px] font-normal leading-none text-[var(--text-body)] transition-transform hover:-translate-y-0.5"
              title="Press S to send email"
            >
              S
            </a>
            <span>anytime to send me an email</span>
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="group/btn inline-flex h-[40px] items-center justify-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-hover)] px-5 text-[14px] font-normal text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] sm:hidden"
          >
            <RollingText>Get In Touch</RollingText>
          </a>
        </div>
      </div>

      <Divider />

      {/* Latest Work Heading (inside 600px column) */}
      <div className="flex flex-col gap-8">
        <SectionHeading
          icon={<Briefcase className="h-[19px] w-[19px]" strokeWidth={1.6} />}
          title="Latest Work"
          description="Some of the AI systems & SaaS products I've shipped."
        />

        <LatestWorkSlideshow />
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
              className="no-scrollbar relative max-h-[85vh] w-full max-w-[480px] overflow-y-auto rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsBioOpen(false)}
                aria-label="Close bio"
                className="absolute right-4 top-4 flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-subtle)] transition-colors hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>

              <div className="mb-4 flex items-center gap-3">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  width={512}
                  height={512}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 rounded-full border border-[var(--border-subtle)] object-cover"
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

              <Divider className="my-5" />

              {/* Additional Bio Details */}
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-2.5">
                  <h4 className="text-[14px] font-semibold text-[var(--text-primary)]">
                    My Work Experience:
                  </h4>
                  <div className="flex flex-col gap-2">
                    {PROFILE.experience.map((item) => (
                      <div
                        key={`${item.period}-${item.role}`}
                        className="grid grid-cols-[110px_1fr] items-baseline gap-3 text-[13.5px]"
                      >
                        <span className="text-[var(--text-muted)]">
                          {item.period}
                        </span>
                        <span className="text-[var(--text-primary)]">
                          {item.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <h4 className="text-[14px] font-semibold text-[var(--text-primary)]">
                    My Education:
                  </h4>
                  <div className="flex flex-col gap-2">
                    {PROFILE.education.map((item) => (
                      <div
                        key={`${item.period}-${item.degree}`}
                        className="grid grid-cols-[110px_1fr] items-baseline gap-3 text-[13.5px]"
                      >
                        <span className="text-[var(--text-muted)]">
                          {item.period}
                        </span>
                        <span className="text-[var(--text-primary)]">
                          {item.degree}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Divider />

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <h4 className="text-[14px] font-semibold text-[var(--text-primary)]">
                      Follow Me:
                    </h4>
                    <SocialIcons />
                  </div>

                  <div className="flex flex-col gap-1">
                    <h4 className="text-[14px] font-semibold text-[var(--text-primary)]">
                      My Email
                    </h4>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="group/mail relative w-fit pb-[2px] text-[14px] text-[var(--text-body)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      {PROFILE.email}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[var(--text-primary)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/mail:scale-x-100"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
