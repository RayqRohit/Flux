"use client";

import { useEffect, useRef } from "react";

const PADDING_Y = 8;
const MIN_THUMB_HEIGHT = 36;
const HIDE_DELAY_MS = 1000;

export function OverlayScrollbar() {
  const thumbRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const thumb = thumbRef.current;
    if (!thumb) return;

    let rafId = 0;

    const updateThumb = (show: boolean) => {
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = window.innerHeight;
      const maxScroll = scrollHeight - clientHeight;

      if (maxScroll <= 0) {
        thumb.style.opacity = "0";
        return;
      }

      const trackHeight = clientHeight - PADDING_Y * 2;
      const thumbHeight = Math.max(
        MIN_THUMB_HEIGHT,
        (clientHeight / scrollHeight) * trackHeight
      );
      const scrollRatio = window.scrollY / maxScroll;
      const y = PADDING_Y + scrollRatio * (trackHeight - thumbHeight);

      thumb.style.height = `${thumbHeight}px`;
      thumb.style.transform = `translate3d(0, ${y}px, 0)`;

      if (show) {
        thumb.style.opacity = "1";
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          thumb.style.opacity = "0";
        }, HIDE_DELAY_MS);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => updateThumb(true));
    };

    const onResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => updateThumb(false));
    };

    // Initial sizing (kept hidden until user scrolls)
    updateThumb(false);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      if (timerRef.current) clearTimeout(timerRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 right-[4px] top-0 z-[60] w-[4px]"
    >
      <div
        ref={thumbRef}
        className="w-full rounded-full bg-[var(--text-primary)]/35 opacity-0 transition-opacity duration-300 ease-out will-change-transform"
        style={{ height: `${MIN_THUMB_HEIGHT}px` }}
      />
    </div>
  );
}
