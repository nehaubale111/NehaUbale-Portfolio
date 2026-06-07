import { Code, Brain, Library, Wrench, Database } from "lucide-react";
import Section from "./Section";

const groups: {
  icon: typeof Code;
  title: string;
  accent: "primary" | "accent" | "primary-glow";
  items: string[];
}[] = [
  {
    icon: Code,
    title: "Programming Languages",
    accent: "primary",
    items: ["Python", "SQL"],
  },
  {
    icon: Brain,
    title: "AI / ML",
    accent: "accent",
    items: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "Generative AI", "RAG"],
  },
  {
    icon: Library,
    title: "Frameworks & Libraries",
    accent: "primary-glow",
    items: ["TensorFlow", "Keras", "PyTorch", "Scikit-learn", "OpenCV", "LangChain", "NumPy", "Pandas"],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    accent: "primary",
    items: ["FastAPI", "Flask", "GitHub", "Postman", "Power BI"],
  },
  {
    icon: Database,
    title: "Databases",
    accent: "accent",
    items: ["MySQL", "PostgreSQL"],
  },
];

const Skills = () => (
  <Section
    id="skills"
    eyebrow="Skills"
    title={<>Tech <span className="text-gradient">stack</span></>}
    description="Tools and technologies I use to build intelligent, data-driven systems."
  >
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {groups.map(({ icon: Icon, title, items, accent }, i) => (
        <div
          key={title}
          className="glass glass-hover group relative overflow-hidden rounded-2xl p-6 animate-fade-up"
          style={{ animationDelay: `${i * 60}ms` }}
        >
          {/* Decorative glow */}
          <div
            className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full blur-3xl transition-all duration-500 ${
              accent === "accent" ? "bg-accent/15 group-hover:bg-accent/25" : "bg-primary/15 group-hover:bg-primary/25"
            }`}
          />
          {/* Top accent bar */}
          <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 -m-0.5 rounded-xl bg-[image:var(--gradient-primary)] opacity-40 blur-md" />
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-glow)]">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <h3 className="font-semibold">{title}</h3>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground/60">0{i + 1}</span>
          </div>

          <div className="relative mt-5 flex flex-wrap gap-2">
            {items.map((s) => (
              <span
                key={s}
                className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-foreground/85 transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;