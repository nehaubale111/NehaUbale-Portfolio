import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children: ReactNode;
  className?: string;
}

const Section = ({ id, eyebrow, title, description, children, className }: SectionProps) => (
  <section id={id} className={cn("section-padding relative", className)}>
    {/* Ambient backdrop */}
    <div className="pointer-events-none absolute inset-0 bg-grid-fade opacity-30" aria-hidden />
    <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" aria-hidden />
    <div className="container relative mx-auto">
      <div className="mx-auto mb-14 max-w-2xl text-center animate-fade-up">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.25em] text-primary backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_hsl(var(--accent))]" />
          {eyebrow}
        </span>
        <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
        <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        {description && (
          <p className="mt-5 text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </div>
  </section>
);

export default Section;