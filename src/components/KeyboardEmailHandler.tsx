"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function KeyboardEmailHandler() {
  const [showToast, setShowToast] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (
        isEditable ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.key.toLowerCase() !== "s"
      ) {
        return;
      }

      setShowToast(true);
      navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
      window.location.href = `mailto:${PROFILE.email}`;

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setShowToast(false), 2600);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="fixed left-1/2 top-5 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] shadow-lg"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Opening email ({PROFILE.email})</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
