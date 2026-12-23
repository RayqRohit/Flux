"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { POPULAR_PRODUCTS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function ProductsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = 260;
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section id="products" className="flex flex-col gap-4">
      <div className="flex items-end justify-between gap-4">
        <SectionHeading
          icon={<ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.6} />}
          title="My Popular Products"
          description="Some of my Most Popular Products in the community."
        />

        <div className="flex shrink-0 items-center gap-1.5 pb-1">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Scroll products left"
            className="flex h-8 w-8 items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Scroll products right"
            className="flex h-8 w-8 items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1"
      >
        {POPULAR_PRODUCTS.map((product) => (
          <a
            key={product.id}
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-[5/6] w-[220px] shrink-0 snap-start overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] transition-colors hover:border-[var(--border-strong)] sm:w-[240px]"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
