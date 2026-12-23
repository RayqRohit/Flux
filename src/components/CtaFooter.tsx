import { CTA_DATA, PROFILE } from "@/data/portfolio";
import { SocialIcons } from "./SocialIcons";
import { RollingText } from "./RollingText";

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
  return (
    <div className="flex flex-col gap-7 pb-28">
      {/* CTA Card */}
      <section className="relative overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)]">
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

          <div className="relative hidden min-h-[250px] sm:block">
            <img
              src={CTA_DATA.previewImage}
              alt="Portfolio Preview"
              className="absolute bottom-0 right-0 h-[84%] w-[96%] rounded-tl-[10px] border-l border-t border-[var(--border-subtle)] object-cover object-left-top"
            />
          </div>
          <div className="pl-5 sm:hidden">
            <img
              src={CTA_DATA.previewImage}
              alt="Portfolio Preview"
              className="aspect-[16/10] w-full rounded-tl-[10px] border-l border-t border-[var(--border-subtle)] object-cover object-left-top"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col items-center justify-between gap-4 pt-1 text-center sm:flex-row sm:items-center sm:text-left">
        <p className="text-[12.5px] leading-[1.6] text-[var(--text-muted)]">
          © 2026 Flux — Designed by{" "}
          <a
            href={PROFILE.social.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-primary)] underline-offset-4 hover:underline"
          >
            Samar Jamil
          </a>{" "}
          • Made in{" "}
          <a
            href="https://framer.com/?via=samar_jamil7"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-primary)] underline-offset-4 hover:underline"
          >
            Framer
          </a>
        </p>

        <SocialIcons />
      </footer>
    </div>
  );
}
