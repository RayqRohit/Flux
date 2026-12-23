"use client";

import { useRef, useState } from "react";
import { POPULAR_PRODUCTS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const TOTAL = POPULAR_PRODUCTS.length;
const GAP = 12;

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
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);
  const pointerIdRef = useRef<number | null>(null);
  const movedRef = useRef(false);

  const goTo = (idx: number) => {
    setActiveIndex(((idx % TOTAL) + TOTAL) % TOTAL);
  };

  // Clone first 2 cards at the end so sliding past item 4 always shows 2 full cards
  const displayProducts = [
    ...POPULAR_PRODUCTS,
    POPULAR_PRODUCTS[0],
    POPULAR_PRODUCTS[1],
  ];

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    pointerIdRef.current = e.pointerId;
    dragStartX.current = e.clientX;
    movedRef.current = false;
    setIsDragging(true);
    setDragOffset(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || pointerIdRef.current !== e.pointerId) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 6) movedRef.current = true;
    setDragOffset(dx);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || pointerIdRef.current !== e.pointerId) return;
    const dx = e.clientX - dragStartX.current;

    setIsDragging(false);
    setDragOffset(0);
    pointerIdRef.current = null;

    if (dx < -45) goTo(activeIndex + 1);
    else if (dx > 45) goTo(activeIndex - 1);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section id="products" className="flex flex-col gap-[25px] pt-6">
      <SectionHeading
        icon={<ShoppingBagIcon />}
        title="My Popular Products"
        description="Some of my Most Popular Products in the community."
      />

      <div className="flex flex-col gap-5">
        {/* 2-up Carousel matching exact flux.framer.wiki layout */}
        <div
          ref={containerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className={`overflow-hidden select-none touch-pan-y ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <div
            className="flex will-change-transform"
            style={{
              gap: `${GAP}px`,
              transform: `translate3d(calc(-${activeIndex} * (50% + ${GAP / 2}px) + ${dragOffset}px), 0, 0)`,
              transition: isDragging
                ? "none"
                : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {displayProducts.map((product, idx) => (
              <a
                key={`${product.id}-${idx}`}
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                onClick={(e) => {
                  if (movedRef.current) e.preventDefault();
                }}
                className="group relative aspect-[5/6] shrink-0 overflow-hidden rounded-[12px] border border-[var(--bg-surface-border)] bg-[var(--bg-card)] p-[6px] transition-colors hover:border-[var(--border-strong)]"
                style={{
                  width: `calc(50% - ${GAP / 2}px)`,
                }}
              >
                <div className="h-full w-full overflow-hidden rounded-[8px]">
                  <img
                    src={product.image}
                    alt={product.title}
                    draggable={false}
                    className="pointer-events-none h-full w-full select-none object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* 4 Centered Pagination Dots */}
        <div className="flex items-center justify-center gap-1.5">
          {POPULAR_PRODUCTS.map((product, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={product.id}
                type="button"
                aria-label={`Show product ${idx + 1}`}
                onClick={() => goTo(idx)}
                className={`h-[7px] w-[7px] rounded-full transition-all duration-200 ${
                  isActive
                    ? "bg-[var(--text-primary)] opacity-100"
                    : "bg-[var(--text-primary)] opacity-25 hover:opacity-50"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
