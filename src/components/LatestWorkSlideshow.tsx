"use client";

import { useEffect, useRef, useState } from "react";
import { LATEST_WORK_SLIDES } from "@/data/portfolio";

const GAP = 20;
const SLIDES = LATEST_WORK_SLIDES;
const COUNT = SLIDES.length;
// Fixed 5-slot ring around the active center so edges are always populated
const SLOT_OFFSETS = [-2, -1, 0, 1, 2];

const wrapMod = (n: number, m: number) => ((n % m) + m) % m;

function getGap(vw: number) {
  return vw >= 640 ? 20 : 12;
}

function getSlideWidth(vw: number) {
  if (vw >= 1920) return 880;
  if (vw >= 1536) return 820;
  if (vw >= 1024) return 660;
  if (vw >= 640) return 540;
  return Math.round(vw * 0.72);
}

export function LatestWorkSlideshow() {
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  // All animation state lives in refs for zero-jank 60fps updates
  const stateRef = useRef({
    position: 0, // continuous slide index
    target: 0, // snapped target slide index
    slideWidth: 660,
    step: 660 + GAP,
    isDragging: false,
    isPaused: false,
    dragStartX: 0,
    dragStartPos: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0, // slides per sec
    lastAutoTime: 0,
    activePointerId: null as number | null,
    lastBaseIdx: Number.NaN,
  });

  useEffect(() => {
    const s = stateRef.current;
    s.lastAutoTime = performance.now();

    const applyLayout = () => {
      const baseIdx = Math.round(s.position);
      const frac = s.position - baseIdx;
      const updateImages = baseIdx !== s.lastBaseIdx;
      if (updateImages) s.lastBaseIdx = baseIdx;

      for (let i = 0; i < SLOT_OFFSETS.length; i++) {
        const slotEl = slotRefs.current[i];
        if (!slotEl) continue;

        const rel = SLOT_OFFSETS[i] - frac;
        const x = rel * s.step - s.slideWidth / 2;
        slotEl.style.width = `${s.slideWidth}px`;
        slotEl.style.transform = `translate3d(${x}px, 0, 0)`;

        if (updateImages) {
          const imgEl = imgRefs.current[i];
          if (imgEl) {
            const slide = SLIDES[wrapMod(baseIdx + SLOT_OFFSETS[i], COUNT)];
            if (imgEl.getAttribute("src") !== slide.src) {
              imgEl.src = slide.src;
              imgEl.alt = slide.alt;
            }
          }
        }
      }
    };

    const handleResize = () => {
      const vw = window.innerWidth;
      s.slideWidth = getSlideWidth(vw);
      s.step = s.slideWidth + getGap(vw);
      applyLayout();
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    let prevTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      if (!s.isDragging) {
        // Auto-advance every 4s when idle
        if (!s.isPaused && now - s.lastAutoTime > 4000) {
          s.target += 1;
          s.lastAutoTime = now;
        }

        // Smooth exponential easing toward target slide
        const diff = s.target - s.position;
        if (Math.abs(diff) > 0.0005) {
          s.position += diff * (1 - Math.exp(-9 * dt));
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
      window.removeEventListener("resize", handleResize);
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
    s.lastAutoTime = s.lastTime;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.isDragging || s.activePointerId !== e.pointerId) return;

    const now = performance.now();
    const dt = Math.max((now - s.lastTime) / 1000, 0.001);
    const dx = e.clientX - s.lastX;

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
    s.lastAutoTime = performance.now();
    setIsDragging(false);

    // Momentum projection so quick flicks glide smoothly to the next/prev slide
    const projected = s.position + Math.max(-0.85, Math.min(0.85, s.velocity * 0.22));
    s.target = Math.round(projected);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      onMouseEnter={() => {
        stateRef.current.isPaused = true;
      }}
      onMouseLeave={() => {
        stateRef.current.isPaused = false;
        stateRef.current.lastAutoTime = performance.now();
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      className={`relative left-1/2 w-screen -translate-x-1/2 select-none overflow-hidden touch-pan-y ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <div className="relative h-[54vw] w-full sm:h-[405px] lg:h-[495px] 2xl:h-[615px] min-[1920px]:h-[660px]">
        {SLOT_OFFSETS.map((offset, i) => {
          const initialSlide = SLIDES[wrapMod(offset, COUNT)];
          return (
            <div
              key={offset}
              ref={(el) => {
                slotRefs.current[i] = el;
              }}
              className="absolute left-1/2 top-0 h-full overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] will-change-transform"
              style={{
                width: "660px",
                transform: `translate3d(${offset * (660 + GAP) - 660 / 2}px, 0, 0)`,
              }}
            >
              <img
                ref={(el) => {
                  imgRefs.current[i] = el;
                }}
                src={initialSlide.src}
                alt={initialSlide.alt}
                width={1600}
                height={1200}
                decoding="async"
                draggable={false}
                className="pointer-events-none h-full w-full select-none object-contain"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
