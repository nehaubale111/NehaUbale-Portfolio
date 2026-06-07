import { GraduationCap, Calendar, MapPin, BookOpen, Award } from "lucide-react";
import Section from "./Section";

const Education = () => (
  <Section
    id="education"
    eyebrow="Education"
    title={<>Academic <span className="text-gradient">background</span></>}
  >
    <div className="mx-auto max-w-3xl animate-fade-up">
      <div className="glass glass-hover group relative overflow-hidden rounded-3xl p-8 md:p-10">
        {/* Background glow */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl transition-all duration-500 group-hover:bg-accent/20" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />

        {/* Corner brackets */}
        <div className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-accent/60 rounded-tl-lg" />
        <div className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-primary/60 rounded-tr-lg" />
        <div className="pointer-events-none absolute left-3 bottom-3 h-5 w-5 border-l-2 border-b-2 border-primary/60 rounded-bl-lg" />
        <div className="pointer-events-none absolute right-3 bottom-3 h-5 w-5 border-r-2 border-b-2 border-accent/60 rounded-br-lg" />

        <div className="relative flex items-start gap-5">
          <div className="relative">
            <div className="absolute inset-0 -m-1 rounded-2xl bg-[image:var(--gradient-primary)] opacity-50 blur-md" />
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[image:var(--gradient-primary)] shadow-[var(--shadow-glow)]">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-primary">Degree</span>
                <h3 className="mt-1 text-xl font-semibold md:text-2xl">Bachelor of Technology</h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                <Calendar className="h-3 w-3" /> Graduating 2026
              </span>
            </div>
            <p className="mt-3 inline-flex items-center gap-2 font-medium text-foreground">
              <BookOpen className="h-4 w-4 text-primary" />
              Mahatma Gandhi Mission University
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" /> Chh. Sambhajinagar, India
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["Artificial Intelligence", "Machine Learning", "Data Structures", "Databases"].map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/50 px-2.5 py-0.5 text-[11px] text-foreground/85"
                >
                  <Award className="h-3 w-3 text-accent" /> {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </Section>
);

export default Education;