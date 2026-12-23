import { Cpu, ArrowUpRight } from "lucide-react";
import { TECH_STACK } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function TechStackSection() {
  return (
    <section id="stack" className="flex flex-col gap-4">
      <SectionHeading
        icon={<Cpu className="h-[19px] w-[19px]" strokeWidth={1.6} />}
        title="Tech Stack"
        description="Some of the tools I use in my workflow."
      />

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {TECH_STACK.map((tool) => (
          <a
            key={tool.id}
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1.5">
                <img
                  src={tool.icon}
                  alt={tool.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[14px] font-medium leading-[1.3] text-[var(--text-primary)]">
                  {tool.name}
                </span>
                <span className="text-[12px] leading-[1.5] text-[var(--text-muted)]">
                  {tool.description}
                </span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]" />
          </a>
        ))}
      </div>
    </section>
  );
}
