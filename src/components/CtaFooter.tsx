"use client";

import { useSyncExternalStore } from "react";
import { CTA_DATA, PROFILE } from "@/data/portfolio";
import { SocialIcons } from "./SocialIcons";
import { RollingText } from "./RollingText";

function formatVadodaraTime() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(new Date())
    .toLowerCase();
}

let cachedTime = "";
function subscribeTime(callback: () => void) {
  cachedTime = formatVadodaraTime();
  const id = setInterval(() => {
    cachedTime = formatVadodaraTime();
    callback();
  }, 15_000);
  return () => clearInterval(id);
}
function getTimeSnapshot() {
  return cachedTime || (cachedTime = formatVadodaraTime());
}
function getServerTimeSnapshot() {
  return "";
}

function HandWaveIcon() {
  return (
    <svg
      width="20"
      height="20"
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

export function CtaFooter() {
  const localTime = useSyncExternalStore(
    subscribeTime,
    getTimeSnapshot,
    getServerTimeSnapshot
  );

  return (
    <div className="flex flex-col gap-7 pb-28">
      {/* CTA Card */}
      <section className="group relative overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)]">
        <div className="grid grid-cols-1 items-stretch sm:grid-cols-[1.22fr_1fr]">
          <div className="flex flex-col justify-center gap-3 p-[28px] sm:py-[36px] sm:pl-[30px] sm:pr-4">
            <div className="pb-1">
              <HandWaveIcon />
            </div>

            <h2 className="text-[22px] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--text-primary)] 2xl:text-[26px]">
              {CTA_DATA.title}
            </h2>
            <p className="max-w-[280px] text-[14px] leading-[1.7] text-[var(--text-body)] opacity-80 2xl:max-w-[330px] 2xl:text-[15.5px]">
              {CTA_DATA.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group/btn inline-flex h-[40px] items-center justify-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-hover)] px-5 text-[14px] font-normal text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] 2xl:h-[44px] 2xl:px-6 2xl:text-[15px]"
              >
                <RollingText>{CTA_DATA.buttonLabel}</RollingText>
              </a>
              <span className="hidden items-center gap-2 text-[13.5px] font-normal text-[var(--text-body)] opacity-85 sm:inline-flex">
                Or Press
                <kbd className="inline-flex h-[26px] min-w-[26px] items-center justify-center rounded-[6px] border border-[var(--bg-surface-border)] bg-[var(--bg-card-hover)] px-1.5 font-sans text-[13px] font-medium leading-none text-[var(--text-primary)]">
                  S
                </kbd>
              </span>
            </div>
          </div>

          <div className="relative hidden min-h-[260px] sm:block">
            <img
              src={CTA_DATA.previewImage}
              alt="Portfolio Preview"
              width={1600}
              height={1200}
              loading="lazy"
              decoding="async"
              className="absolute bottom-[-8px] left-0 h-[84%] w-[122%] max-w-none rounded-tl-[10px] border-l border-t border-[var(--border-strong)] object-cover object-left-top shadow-[-12px_-8px_32px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:-translate-x-10 group-hover:-translate-y-2"
            />
          </div>
          <div className="pl-5 sm:hidden">
            <img
              src={CTA_DATA.previewImage}
              alt="Portfolio Preview"
              width={1600}
              height={1200}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full rounded-tl-[10px] border-l border-t border-[var(--border-subtle)] object-cover object-left-top"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col items-center justify-between gap-4 pt-1 text-center sm:flex-row sm:items-center sm:text-left">
        <p className="inline-flex items-center gap-1.5 text-[13px] leading-[1.6] text-[var(--text-muted)]">
          <span>
            {localTime ? `${localTime} in Vadodara, India` : "Vadodara, India"}
          </span>
          <svg
            viewBox="0 0 24 24"
            className="h-[13px] w-[13px] shrink-0 fill-current"
            aria-hidden="true"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </p>

        <SocialIcons />
      </footer>
    </div>
  );
}
