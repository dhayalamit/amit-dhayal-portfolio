import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-3xl space-y-4", className)}>
      <p className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
        <span className="h-px w-6 bg-sky-400/70" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="font-display text-section-title font-bold text-slate-50">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
