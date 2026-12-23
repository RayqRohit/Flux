export function Divider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`h-px w-full bg-[var(--border-subtle)] ${className}`}
      aria-hidden="true"
    />
  );
}
