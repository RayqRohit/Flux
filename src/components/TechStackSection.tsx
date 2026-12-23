import { ArrowUpRight, Layers } from "lucide-react";
import { TECH_STACK } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

function ToolBadge({ id }: { id: string }) {
  switch (id) {
    case "nextjs":
      return (
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[#0a0a0a] text-white ring-1 ring-white/15 sm:h-[46px] sm:w-[46px] 2xl:h-[52px] 2xl:w-[52px]">
          <svg viewBox="0 0 24 24" className="h-[25px] w-[25px]" fill="none" aria-hidden="true">
            <path
              d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M8.5 16V8l9.2 11.4"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15.5 8v4.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
    case "openai":
      return (
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[#0a0a0a] text-white ring-1 ring-white/15 sm:h-[46px] sm:w-[46px] 2xl:h-[52px] 2xl:w-[52px]">
          <svg viewBox="0 0 24 24" className="h-[25px] w-[25px]" fill="currentColor" aria-hidden="true">
            <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z" />
          </svg>
        </div>
      );
    case "n8n":
      return (
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[#0a0a0a] text-[#ea4b71] ring-1 ring-white/15 sm:h-[46px] sm:w-[46px] 2xl:h-[52px] 2xl:w-[52px]">
          <svg viewBox="0 0 24 24" className="h-[25px] w-[25px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="5" cy="12" r="2.2" />
            <circle cx="12" cy="12" r="2.2" />
            <circle cx="19" cy="7" r="2.2" />
            <circle cx="19" cy="17" r="2.2" />
            <path d="M7.2 12h2.6" />
            <path d="M14.2 12h1.3c1 0 1.3-.7 1.3-2.5S17 7 16.8 7" />
            <path d="M14.2 12h1.3c1 0 1.3.7 1.3 2.5S17 17 16.8 17" />
          </svg>
        </div>
      );
    case "supabase":
      return (
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[#0a0a0a] text-[#3ecf8e] ring-1 ring-white/15 sm:h-[46px] sm:w-[46px] 2xl:h-[52px] 2xl:w-[52px]">
          <svg viewBox="0 0 24 24" className="h-[24px] w-[24px]" fill="currentColor" aria-hidden="true">
            <path d="M13.68 21.52c-.57.72-1.73.32-1.74-.6l-.2-10.35h7.8c1.41 0 2.2 1.64 1.32 2.75l-7.18 8.2ZM10.32 2.48c.57-.72 1.73-.32 1.74.6l.13 10.35H4.46c-1.41 0-2.2-1.64-1.32-2.75l7.18-8.2Z" />
          </svg>
        </div>
      );
    case "stripe":
      return (
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[#635bff] text-white ring-1 ring-white/15 sm:h-[46px] sm:w-[46px] 2xl:h-[52px] 2xl:w-[52px]">
          <svg viewBox="4.1 3.25 20 23" className="h-[24px] w-[24px]" fill="currentColor" aria-hidden="true">
            <path d="M13.98 10.6c0-.87.72-1.2 1.9-1.2 1.7 0 3.85.52 5.55 1.44V5.56c-1.86-.74-3.7-1.03-5.55-1.03-4.54 0-7.56 2.37-7.56 6.33 0 6.18 8.5 5.19 8.5 7.86 0 1.03-.9 1.36-2.15 1.36-1.86 0-4.24-.77-6.12-1.8v5.34c2.09.9 4.2 1.28 6.12 1.28 4.65 0 7.85-2.3 7.85-6.31-.02-6.67-8.54-5.48-8.54-8z" />
          </svg>
        </div>
      );
    case "vercel":
      return (
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[#0a0a0a] text-white ring-1 ring-white/15 sm:h-[46px] sm:w-[46px] 2xl:h-[52px] 2xl:w-[52px]">
          <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] -translate-y-[1px]" fill="currentColor" aria-hidden="true">
            <path d="M12 3.5 21.5 20H2.5L12 3.5Z" />
          </svg>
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
        icon={<Layers className="h-[23px] w-[23px]" strokeWidth={1.6} />}
        title="Tech Stack"
        description="The core tools I use to ship AI & SaaS fast."
      />

      <div className="grid grid-cols-2 gap-[10px] sm:grid-cols-3">
        {TECH_STACK.map((tool) => (
          <a
            key={tool.id}
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-[10px] rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-[10px] py-[11px] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)] sm:gap-[13px] sm:px-[14px] sm:py-[13px]"
          >
            {/* Hover-reveal top-right arrow matching reference */}
            <ArrowUpRight
              className="absolute right-[9px] top-[9px] h-[12px] w-[12px] -translate-x-1 translate-y-1 text-[var(--text-primary)] opacity-0 transition-all duration-200 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-80"
              strokeWidth={1.8}
            />

            <ToolBadge id={tool.id} />

            <div className="flex min-w-0 flex-col gap-[1px]">
              <span className="truncate text-[14.5px] font-medium leading-[1.3] text-[var(--text-primary)] sm:text-[16px] 2xl:text-[18px]">
                {tool.name}
              </span>
              <span className="truncate text-[11.5px] font-normal leading-[1.4] text-[var(--text-body)] opacity-70 sm:text-[13px] 2xl:text-[14px]">
                {tool.description}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
