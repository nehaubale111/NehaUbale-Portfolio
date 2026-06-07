import { Brain, Code2, LineChart, Sparkles, Award, Rocket } from "lucide-react";
import Section from "./Section";

const highlights = [
  { icon: Brain, label: "AI / ML Focus", text: "Deep learning, NLP, computer vision and generative AI.", color: "text-primary" },
  { icon: LineChart, label: "Data Science", text: "EDA, visualization and insight generation from real data.", color: "text-accent" },
  { icon: Code2, label: "Python Developer", text: "Backend APIs with Flask & FastAPI for AI applications.", color: "text-primary-glow" },
];

const stats = [
  { icon: Rocket, value: "10+", label: "Projects Shipped" },
  { icon: Award, value: "3", label: "Internships" },
  { icon: Sparkles, value: "5+", label: "AI Domains" },
];

const About = () => (
  <Section
    id="about"
    eyebrow="About Me"
    title={<>A little bit <span className="text-gradient">about me</span></>}
  >
    <div className="grid gap-10 lg:grid-cols-5 lg:items-center">
      <div className="lg:col-span-3 space-y-5 animate-fade-up">
        <div className="glass relative overflow-hidden rounded-3xl p-7 md:p-9">
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
          <div className="relative space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              I'm <span className="text-foreground font-semibold">Neha Ubale</span>, an aspiring
              <span className="text-gradient font-semibold"> AIML engineer </span>
              with a strong interest in artificial intelligence, data science, and data analytics.
            </p>
            <p>
              I enjoy working with <span className="text-foreground">Python</span> and building practical
              solutions through real-world projects — from computer vision systems to RAG-based
              generative AI assistants.
            </p>
            <p>
              Currently gaining hands-on experience through internships, I aim to grow as a
              skilled AI professional shaping intelligent, useful products.
            </p>
          </div>

          <div className="relative mt-7 grid grid-cols-3 gap-3 border-t border-border/50 pt-6">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <Icon className="mx-auto h-4 w-4 text-accent" />
                <div className="mt-1.5 text-xl font-bold text-gradient md:text-2xl">{value}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-4">
        {highlights.map(({ icon: Icon, label, text, color }, i) => (
          <div
            key={label}
            className="glass glass-hover group relative overflow-hidden rounded-2xl p-5 flex gap-4 animate-fade-up"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-all duration-500 group-hover:bg-accent/20" />
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[image:var(--gradient-primary)] shadow-[var(--shadow-glow)]">
              <Icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="relative">
              <h3 className={`font-semibold ${color}`}>{label}</h3>
              <p className="mt-0.5 text-sm text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

export default About;