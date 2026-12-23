import { ArrowUpRight, Layers } from "lucide-react";
import { TECH_STACK } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function TechStackSection() {
  return (
    <section id="stack" className="flex flex-col gap-[25px]">
      <SectionHeading
        icon={<Layers className="h-[20px] w-[20px]" strokeWidth={1.6} />}
        title="Tech Stack"
        description="Some of the tools I use in my workflow."
      />

      <div className="grid grid-cols-2 gap-[10px] sm:grid-cols-3">
        {TECH_STACK.map((tool) => {
          const isWhiteIcon = tool.id === "framer" || tool.id === "figma";
          return (
            <a
              key={tool.id}
              href={tool.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-[11px] rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-[12px] py-[11px] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]"
            >
              {/* Hover-reveal top-right arrow matching reference */}
              <ArrowUpRight
                className="absolute right-[9px] top-[9px] h-[12px] w-[12px] -translate-x-1 translate-y-1 text-[var(--text-primary)] opacity-0 transition-all duration-200 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-80"
                strokeWidth={1.8}
              />

              <div
                className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center overflow-hidden rounded-[9px] 2xl:h-[46px] 2xl:w-[46px] ${
                  isWhiteIcon
                    ? "border border-[var(--border-subtle)] bg-white p-[3px]"
                    : ""
                }`}
              >
                <img
                  src={tool.icon}
                  alt={tool.name}
                  className={`h-full w-full ${
                    isWhiteIcon ? "object-contain" : "object-cover"
                  }`}
                />
              </div>

              <div className="flex min-w-0 flex-col gap-[1px]">
                <span className="truncate text-[15px] font-medium leading-[1.3] text-[var(--text-primary)] 2xl:text-[16.5px]">
                  {tool.name}
                </span>
                <span className="truncate text-[12px] font-normal leading-[1.4] text-[var(--text-body)] opacity-70 2xl:text-[13px]">
                  {tool.description}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
