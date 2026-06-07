import {
  ArrowRight,
  Download,
  Mail,
  Sparkles,
  Brain,
  Code2,
  Database,
  Cpu,
  ChevronDown,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/neha-portrait.jpg";
import resumeAsset from "@/assets/Neha_Ubale_Resume.pdf.asset.json";

const marqueeTags = [
  "Python",
  "TensorFlow",
  "PyTorch",
  "LangChain",
  "Scikit-learn",
  "Pandas",
  "OpenCV",
  "FastAPI",
  "RAG",
  "GenAI",
  "LLMs",
  "Data Science",
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-24 md:pt-36 md:pb-32 px-6 md:px-10"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid-fade opacity-60" aria-hidden />
      <div
        className="absolute -top-32 -left-24 h-80 w-80 rounded-full bg-primary/30 blur-3xl animate-pulse-glow"
        aria-hidden
      />
      <div
        className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-accent/25 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute bottom-0 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-primary-glow/10 blur-3xl"
        aria-hidden
      />

      <div className="container relative mx-auto grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        {/* LEFT — Text */}
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-medium text-foreground/90 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for opportunities
            <Sparkles className="h-3.5 w-3.5 text-accent" />
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            Hi, I'm{" "}
            <span
              className="text-gradient animate-shimmer"
              style={{
                backgroundImage:
                  "linear-gradient(110deg, hsl(var(--foreground)) 0%, hsl(var(--primary-glow)) 35%, hsl(var(--accent-glow)) 65%, hsl(var(--foreground)) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Neha Ubale
            </span>
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-base font-medium text-foreground/80 md:text-lg">
            <span className="inline-flex items-center gap-2">
              <Brain className="h-4 w-4 text-primary" /> AIML Engineer
            </span>
            <span className="text-border">/</span>
            <span className="inline-flex items-center gap-2">
              <Database className="h-4 w-4 text-accent" /> Data Science
            </span>
            <span className="text-border">/</span>
            <span className="inline-flex items-center gap-2">
              <Code2 className="h-4 w-4 text-primary-glow" /> Python Dev
            </span>
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Passionate about artificial intelligence, data science, and analytics —
            crafting real-world solutions with{" "}
            <span className="text-foreground">Python</span>,{" "}
            <span className="text-foreground">deep learning</span>, and{" "}
            <span className="text-foreground">generative AI</span>.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-accent" />
            Based in India · Open to WFO, Remote & Hybrid
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 md:gap-4">
            <Button asChild variant="hero" size="xl">
              <a href="#projects">
                View Projects <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="glow" size="xl" className="rounded-full">
              <a href="#contact">
                <Mail className="h-4 w-4" /> Contact Me
              </a>
            </Button>
            <Button asChild variant="cyan" size="xl" className="rounded-full">
              <a
                href={resumeAsset.url}
                target="_blank"
                rel="noopener noreferrer"
                download="Neha_Ubale_Resume.pdf"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
            </Button>
          </div>

          <div className="mt-12 grid max-w-md grid-cols-3 gap-3 md:gap-6">
            {[
              { v: "10+", l: "Projects" },
              { v: "3", l: "Internships" },
              { v: "AI/ML", l: "Focus" },
            ].map((s) => (
              <div
                key={s.l}
                className="glass glass-hover rounded-2xl px-4 py-4 text-center"
              >
                <div className="text-2xl font-bold text-gradient">{s.v}</div>
                <div className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Portrait with orbital ring */}
        <div
          className="relative mx-auto w-full max-w-md animate-fade-up"
          style={{ animationDelay: "150ms" }}
        >
          {/* Outer orbital rings */}
          <div
            className="pointer-events-none absolute inset-0 -m-6 rounded-full border border-primary/20 animate-spin-slow"
            aria-hidden
          >
            <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_20px_hsl(var(--primary))]" />
            <div className="absolute bottom-0 right-1/4 h-2 w-2 translate-y-1/2 rounded-full bg-accent shadow-[0_0_15px_hsl(var(--accent))]" />
          </div>
          <div
            className="pointer-events-none absolute inset-0 -m-12 rounded-full border border-dashed border-accent/15 animate-spin-reverse"
            aria-hidden
          >
            <div className="absolute right-0 top-1/3 h-2 w-2 translate-x-1/2 rounded-full bg-accent shadow-[0_0_15px_hsl(var(--accent))]" />
          </div>

          {/* Glow halo */}
          <div className="absolute inset-4 -z-10 rounded-full bg-[image:var(--gradient-primary)] opacity-40 blur-3xl" />

          {/* Portrait — circular mask */}
          <div className="relative aspect-square overflow-hidden rounded-full glass glow-border animate-float">
            {/* Gradient ring */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full p-[3px]"
              style={{
                background:
                  "conic-gradient(from 180deg at 50% 50%, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--primary-glow)), hsl(var(--primary)))",
                WebkitMask:
                  "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
              aria-hidden
            />
            <img
              src={portrait}
              alt="Neha Ubale, Aspiring AIML Engineer"
              width={1024}
              height={1024}
              className="h-full w-full rounded-full object-cover transition-transform duration-700 hover:scale-105"
            />
            {/* Subtle bottom vignette */}
            <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>

          {/* Bottom name plate (outside circle) */}
          <div className="relative z-10 mx-auto -mt-4 flex w-fit items-center justify-between gap-4 rounded-full glass px-4 py-2 text-xs shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2">
              <Cpu className="h-3.5 w-3.5 text-accent" />
              <span className="font-medium text-foreground">Neha Ubale</span>
            </div>
            <span className="text-muted-foreground">AIML · '25</span>
          </div>

          {/* Floating chips */}
          <div
            className="absolute -left-3 top-8 glass rounded-2xl px-3.5 py-2 text-xs shadow-[var(--shadow-card)] animate-float md:-left-6"
            style={{ animationDelay: "1s" }}
          >
            <span className="text-accent font-mono">{"</>"}</span>{" "}
            <span className="font-medium">Python · AI</span>
          </div>
          <div
            className="absolute -right-3 bottom-24 glass rounded-2xl px-3.5 py-2 text-xs shadow-[var(--shadow-card)] animate-float md:-right-6"
            style={{ animationDelay: "2s" }}
          >
            <span className="text-primary">★</span>{" "}
            <span className="font-medium">GenAI · RAG</span>
          </div>
          <div
            className="absolute -right-2 top-1/2 hidden glass rounded-2xl px-3.5 py-2 text-xs shadow-[var(--shadow-card)] animate-float md:flex md:-right-10"
            style={{ animationDelay: "0.5s" }}
          >
            <Brain className="mr-1.5 h-3.5 w-3.5 text-accent" />
            <span className="font-medium">Deep Learning</span>
          </div>
        </div>
      </div>

      {/* Marquee tech strip */}
      <div className="container relative mx-auto mt-20">
        <div
          className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/30 py-3 backdrop-blur"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
          }}
        >
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap pr-10">
            {[...marqueeTags, ...marqueeTags].map((tag, i) => (
              <span
                key={`${tag}-${i}`}
                className="text-sm font-medium uppercase tracking-widest text-muted-foreground"
              >
                <span className="mr-10 text-primary">✦</span>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-foreground md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce-slow" />
      </a>
    </section>
  );
};

export default Hero;