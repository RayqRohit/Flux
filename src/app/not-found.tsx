import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "404",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--bg-page)] px-4 text-[var(--text-primary)]">
      <div className="flex w-full max-w-[460px] flex-col items-start gap-5 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-hover)] px-3 py-1 text-[12px] font-medium tracking-wide text-[var(--text-muted)]">
          <span className="h-[6px] w-[6px] rounded-full bg-[#3ecf8e]" />
          404
        </span>

        <div className="flex flex-col gap-2">
          <h1 className="text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[30px]">
            Page not found.
          </h1>
          <p className="text-[14.5px] leading-[1.7] text-[var(--text-body)]">
            The route you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex h-[40px] items-center gap-2 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-hover)] px-4 text-[14px] font-normal text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
