import { Mail } from "lucide-react";
import { CTA_DATA, PROFILE } from "@/data/portfolio";
import { SocialIcons } from "./SocialIcons";

export function CtaFooter() {
  return (
    <div className="flex flex-col gap-8 pb-28">
      {/* CTA Card */}
      <section className="relative overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)]">
        <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-3 p-6">
            <h2 className="text-[20px] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--text-primary)]">
              {CTA_DATA.title}
            </h2>
            <p className="text-[14px] leading-[1.7] text-[var(--text-body)]">
              {CTA_DATA.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-[7px] bg-[var(--cta-bg)] px-4 py-2 text-[13px] font-medium text-[var(--cta-text)] transition-opacity hover:opacity-85"
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={2} />
                {CTA_DATA.buttonLabel}
              </a>
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--text-subtle)]">
                Or Press
                <kbd className="inline-flex h-5 w-5 items-center justify-center rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[10px] font-semibold text-[var(--text-primary)]">
                  S
                </kbd>
              </span>
            </div>
          </div>

          <div className="relative hidden h-full min-h-[190px] sm:block">
            <img
              src={CTA_DATA.previewImage}
              alt="Portfolio Preview"
              className="absolute -bottom-4 -right-6 h-[112%] w-[112%] rotate-[-4deg] rounded-tl-[10px] border border-[var(--border-subtle)] object-cover shadow-xl"
            />
          </div>
          <div className="px-6 pb-6 sm:hidden">
            <img
              src={CTA_DATA.previewImage}
              alt="Portfolio Preview"
              className="aspect-[16/10] w-full rounded-[8px] border border-[var(--border-subtle)] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col items-start justify-between gap-4 border-t border-[var(--divider-fade)] pt-6 sm:flex-row sm:items-center">
        <p className="text-[12px] leading-[1.6] text-[var(--text-muted)]">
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
