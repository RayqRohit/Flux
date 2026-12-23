"use client";

import { useEffect, useRef, useState } from "react";
import { POPULAR_PRODUCTS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const TOTAL = POPULAR_PRODUCTS.length;
const GAP = 12;
// Fixed 5-slot virtualized ring so both mobile (1-up + peek) and desktop (2-up) never show gaps
const SLOT_OFFSETS = [-1, 0, 1, 2, 3];

const wrapMod = (n: number, m: number) => ((n % m) + m) % m;

function ShoppingBagIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth="16"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="32" y="48" width="192" height="160" rx="12" />
      <path d="M168 88a40 40 0 0 1-80 0" />
    </svg>
  );
}

export function ProductsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [activeDot, setActiveDot] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const stateRef = useRef({
    position: 0,
    target: 0,
    cardWidth: 320,
    step: 320 + GAP,
    cardHeight: 384,
    isDragging: false,
    dragStartX: 0,
    dragStartPos: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    moved: false,
    activePointerId: null as number | null,
    lastBaseIdx: Number.NaN,
    lastDot: 0,
  });

  useEffect(() => {
    const s = stateRef.current;

    const applyLayout = () => {
      const baseIdx = Math.round(s.position);
      const frac = s.position - baseIdx;
      const updateContent = baseIdx !== s.lastBaseIdx;
      if (updateContent) {
        s.lastBaseIdx = baseIdx;
        const dot = wrapMod(baseIdx, TOTAL);
        if (dot !== s.lastDot) {
          s.lastDot = dot;
          setActiveDot(dot);
        }
      }

      for (let i = 0; i < SLOT_OFFSETS.length; i++) {
        const slotEl = slotRefs.current[i];
        if (!slotEl) continue;

        const rel = SLOT_OFFSETS[i] - frac;
        const x = rel * s.step;
        slotEl.style.width = `${s.cardWidth}px`;
        slotEl.style.height = `${s.cardHeight}px`;
        slotEl.style.transform = `translate3d(${x}px, 0, 0)`;

        if (updateContent) {
          const product = POPULAR_PRODUCTS[wrapMod(baseIdx + SLOT_OFFSETS[i], TOTAL)];
          slotEl.href = product.href;
          const imgEl = imgRefs.current[i];
          if (imgEl && imgEl.getAttribute("src") !== product.image) {
            imgEl.src = product.image;
            imgEl.alt = product.title;
          }
        }
      }
    };

    const measure = () => {
      const container = containerRef.current;
      if (!container) return;
      const cw = container.clientWidth;
      const mobile = window.innerWidth < 640;
      const cardW = mobile ? cw * 0.92 : (cw - GAP) / 2;
      s.cardWidth = cardW;
      s.cardHeight = cardW * (6 / 5);
      s.step = cardW + GAP;
      container.style.height = `${s.cardHeight}px`;
      applyLayout();
    };

    measure();
    window.addEventListener("resize", measure);

    let rafId = 0;
    let prevTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      if (!s.isDragging) {
        const diff = s.target - s.position;
        if (Math.abs(diff) > 0.0005) {
          s.position += diff * (1 - Math.exp(-10 * dt));
        } else {
          s.position = s.target;
        }
      }

      applyLayout();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const s = stateRef.current;
    s.activePointerId = e.pointerId;
    s.isDragging = true;
    s.dragStartX = e.clientX;
    s.dragStartPos = s.position;
    s.lastX = e.clientX;
    s.lastTime = performance.now();
    s.velocity = 0;
    s.moved = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.isDragging || s.activePointerId !== e.pointerId) return;
    const now = performance.now();
    const dt = Math.max((now - s.lastTime) / 1000, 0.001);
    const dx = e.clientX - s.lastX;

    if (Math.abs(e.clientX - s.dragStartX) > 6) s.moved = true;
    s.velocity = -(dx / s.step) / dt;
    s.position = s.dragStartPos - (e.clientX - s.dragStartX) / s.step;
    s.lastX = e.clientX;
    s.lastTime = now;
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.isDragging || s.activePointerId !== e.pointerId) return;

    s.activePointerId = null;
    s.isDragging = false;
    setIsDragging(false);

    const projected =
      s.position + Math.max(-0.85, Math.min(0.85, s.velocity * 0.2));
    s.target = Math.round(projected);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const goToDot = (dotIdx: number) => {
    const s = stateRef.current;
    const currentDot = wrapMod(Math.round(s.target), TOTAL);
    let delta = dotIdx - currentDot;
    // Always take the shortest direction around the infinite ring
    if (delta > TOTAL / 2) delta -= TOTAL;
    if (delta < -TOTAL / 2) delta += TOTAL;
    s.target = Math.round(s.target) + delta;
  };

  return (
    <section id="products" className="flex flex-col gap-[25px]">
      <SectionHeading
        icon={<ShoppingBagIcon />}
        title="My Popular Products"
        description="Ready-to-deploy AI blueprints & SaaS starter kits."
      />

      <div className="flex flex-col gap-5">
        <div
          ref={containerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          className={`relative w-full overflow-hidden select-none touch-pan-y ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{ height: "384px" }}
        >
          {SLOT_OFFSETS.map((offset, i) => {
            const initialProduct = POPULAR_PRODUCTS[wrapMod(offset, TOTAL)];
            return (
              <a
                key={offset}
                ref={(el) => {
                  slotRefs.current[i] = el;
                }}
                href={initialProduct.href}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                onClick={(e) => {
                  if (stateRef.current.moved) e.preventDefault();
                }}
                className="group absolute left-0 top-0 overflow-hidden rounded-[12px] border border-[var(--bg-surface-border)] bg-[var(--bg-card)] p-[6px] transition-colors hover:border-[var(--border-strong)] will-change-transform"
              >
                <div className="h-full w-full overflow-hidden rounded-[8px]">
                  <img
                    ref={(el) => {
                      imgRefs.current[i] = el;
                    }}
                    src={initialProduct.image}
                    alt={initialProduct.title}
                    width={1000}
                    height={1251}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="pointer-events-none h-full w-full select-none object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </a>
            );
          })}
        </div>

        {/* 4 Centered Pagination Dots */}
        <div className="flex items-center justify-center gap-0">
          {POPULAR_PRODUCTS.map((product, idx) => {
            const isActive = idx === activeDot;
            return (
              <button
                key={product.id}
                type="button"
                aria-label={`Show product ${idx + 1}`}
                onClick={() => goToDot(idx)}
                className="flex h-6 w-[15px] cursor-pointer items-center justify-center rounded-full"
              >
                <span
                  className={`h-[7px] w-[7px] rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-[var(--text-primary)] opacity-100"
                      : "bg-[var(--text-primary)] opacity-25 hover:opacity-50"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
