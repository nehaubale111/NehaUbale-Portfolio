import { Briefcase, Calendar, Building2 } from "lucide-react";
import Section from "./Section";

const items = [
  {
    role: "AIML Intern",
    company: "Prabha Technology Private Limited",
    period: "Jan 2026 – May 2026",
    description:
      "Worked on backend development and AI-based features using Python. Contributed to real-world projects, improving problem-solving and practical implementation skills.",
    tags: ["Python", "Backend", "AI Features"],
  },
  {
    role: "AI Intern",
    company: "BCITS, Bengaluru",
    period: "6-month internship",
    description:
      "Worked on ICR Image Detection, L1 Validation System, and a Generative AI project. Developed AI solutions involving image text extraction, validation logic, and GenAI outputs.",
    tags: ["Computer Vision", "GenAI", "Validation"],
  },
  {
    role: "Data Analysis Intern",
    company: "Cognifyz Technologies",
    period: "July 2025 – August 2025",
    description:
      "Performed data cleaning, preprocessing, and exploratory data analysis on real-world datasets using Python. Created visualizations and insights to support data-driven decisions.",
    tags: ["EDA", "Python", "Visualization"],
  },
];

const Experience = () => (
  <Section
    id="experience"
    eyebrow="Experience"
    title={<>Internship <span className="text-gradient">journey</span></>}
  >
    <div className="relative mx-auto max-w-3xl">
      {/* Vertical line with glowing dot at top */}
      <div className="absolute left-5 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
      <div className="absolute left-5 md:left-6 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_15px_hsl(var(--primary))]" />

      <div className="space-y-8">
        {items.map((item, i) => (
          <div
            key={i}
            className="relative pl-14 md:pl-20 animate-fade-up"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            {/* Timeline node */}
            <div className="absolute left-0 top-1">
              <div className="absolute inset-0 -m-1 rounded-full bg-[image:var(--gradient-primary)] opacity-60 blur-md" />
              <div className="relative flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-[image:var(--gradient-primary)] shadow-[var(--shadow-glow)]">
                <Briefcase className="h-4 w-4 md:h-5 md:w-5 text-primary-foreground" />
              </div>
            </div>

            <div className="glass glass-hover group relative overflow-hidden rounded-2xl p-6">
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-all duration-500 group-hover:bg-accent/20" />
              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold">{item.role}</h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                    <Calendar className="h-3 w-3" /> {item.period}
                  </span>
                </div>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  <Building2 className="h-3.5 w-3.5" /> {item.company}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-secondary/50 px-2.5 py-0.5 text-[11px] text-foreground/85 transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

export default Experience;