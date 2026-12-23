import {
  ArrowUpRight,
  Layers,
  Cpu,
  Workflow,
  Database,
  CreditCard,
  Triangle,
} from "lucide-react";
import { TECH_STACK } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

function ToolBadge({ id }: { id: string }) {
  switch (id) {
    case "nextjs":
      return (
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[9px] bg-[#0a0a0a] text-[17px] font-bold text-white ring-1 ring-white/15 2xl:h-[46px] 2xl:w-[46px]">
          N
        </div>
      );
    case "openai":
      return (
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[9px] bg-[#10a37f]/15 text-[#10a37f] ring-1 ring-[#10a37f]/25 2xl:h-[46px] 2xl:w-[46px]">
          <Cpu className="h-5 w-5" strokeWidth={1.8} />
        </div>
      );
    case "n8n":
      return (
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[9px] bg-[#ff6d5a]/15 text-[#ff6d5a] ring-1 ring-[#ff6d5a]/25 2xl:h-[46px] 2xl:w-[46px]">
          <Workflow className="h-5 w-5" strokeWidth={1.8} />
        </div>
      );
    case "supabase":
      return (
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[9px] bg-[#3ecf8e]/15 text-[#3ecf8e] ring-1 ring-[#3ecf8e]/25 2xl:h-[46px] 2xl:w-[46px]">
          <Database className="h-5 w-5" strokeWidth={1.8} />
        </div>
      );
    case "stripe":
      return (
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[9px] bg-[#635bff]/15 text-[#635bff] ring-1 ring-[#635bff]/25 2xl:h-[46px] 2xl:w-[46px]">
          <CreditCard className="h-5 w-5" strokeWidth={1.8} />
        </div>
      );
    case "vercel":
      return (
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[9px] bg-[#0a0a0a] text-white ring-1 ring-white/15 2xl:h-[46px] 2xl:w-[46px]">
          <Triangle className="h-4 w-4 fill-current" />
        </div>
      );
    default:
      return null;
  }
}

export function TechStackSection() {
  return (
    <section id="stack" className="flex flex-col gap-[25px]">
      <SectionHeading
        icon={<Layers className="h-[20px] w-[20px]" strokeWidth={1.6} />}
        title="Tech Stack"
        description="The core tools I use to ship AI & SaaS fast."
      />

      <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-3">
        {TECH_STACK.map((tool) => (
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

            <ToolBadge id={tool.id} />

            <div className="flex min-w-0 flex-col gap-[1px]">
              <span className="truncate text-[15px] font-medium leading-[1.3] text-[var(--text-primary)] 2xl:text-[16.5px]">
                {tool.name}
              </span>
              <span className="truncate text-[12px] font-normal leading-[1.4] text-[var(--text-body)] opacity-70 2xl:text-[13px]">
                {tool.description}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
