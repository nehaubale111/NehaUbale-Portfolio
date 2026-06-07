import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import Section from "./Section";

const projects = [
  {
    title: "OCR Image Detection System",
    description: "Optical Character Recognition system to detect and extract text from images using computer vision and deep learning.",
    tags: ["Computer Vision", "Deep Learning", "OpenCV"],
  },
  {
    title: "L1 Validation System",
    description: "Validation system to verify data accuracy using predefined rules, error detection, and consistency checks.",
    tags: ["Python", "Validation", "Data"],
  },
  {
    title: "Generative AI (RAG)",
    description: "RAG-based solution generating context-aware responses by integrating LLMs with retrieval systems.",
    tags: ["GenAI", "RAG", "LLM"],
  },
  {
    title: "ERP System",
    description: "Backend APIs and core modules such as employee management and communication systems using Python and Flask.",
    tags: ["Flask", "Backend", "MySQL"],
  },
  {
    title: "AI-Powered ERP Placement System",
    description: "Flask + MySQL placement ERP with role-based dashboards, job posting, application tracking, NLP resume parsing & recommendations.",
    tags: ["Flask", "NLP", "MySQL"],
  },
  {
    title: "Enterprise Knowledge Assistant",
    description: "RAG-based knowledge assistant using LLMs, FastAPI, React, embeddings and FAISS for smart document search with role-based access.",
    tags: ["RAG", "FastAPI", "FAISS"],
  },
  {
    title: "DeepFake Detection",
    description: "ResNet-based deep learning model to detect AI-generated videos with 92% accuracy. Deployed Flask app on Google Cloud.",
    tags: ["ResNet", "Deep Learning", "GCP"],
  },
  {
    title: "AI Crop Disease Detection",
    description: "CNN-based model to classify crop diseases from images using preprocessing, augmentation, training, evaluation & OpenCV.",
    tags: ["CNN", "OpenCV", "Agriculture"],
  },
  {
    title: "AI Voice Assistant",
    description: "Real-time voice assistant using NLP and RAG with speech-to-text, embeddings, LLM APIs, FastAPI, and voice I/O.",
    tags: ["Voice AI", "RAG", "FastAPI"],
  },
  {
    title: "Health Prediction App",
    description: "AI/ML Health Prediction App using Python, Flask, SQLite, and Machine Learning with CRUD operations and health risk prediction.",
    tags: ["Flask", "ML", "SQLite"],
    github: "https://github.com/nehaubale111/Health-Prediction-App",
  },
];

const Projects = () => (
  <Section
    id="projects"
    eyebrow="Portfolio"
    title={<>Selected <span className="text-gradient">projects</span></>}
    description="A glimpse at projects spanning computer vision, generative AI, and full-stack AI applications."
  >
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => (
        <article
          key={p.title}
          className="glass glass-hover group relative flex flex-col overflow-hidden rounded-2xl p-6 animate-fade-up"
          style={{ animationDelay: `${i * 60}ms` }}
        >
          {/* Hover gradient border glow */}
          <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[image:var(--gradient-primary)] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-20" />

          {/* Decorative gradient header */}
          <div className="relative mb-5 h-36 overflow-hidden rounded-xl bg-secondary/50 border border-border/60">
            <div className="absolute inset-0 grid-bg opacity-70" />
            <div className="absolute inset-0 bg-[image:var(--gradient-primary)] opacity-15 transition-opacity duration-500 group-hover:opacity-35" />
            {/* Animated scanning line */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            {/* Big project number */}
            <div className="absolute right-3 top-2 font-mono text-5xl font-bold text-foreground/5 transition-colors group-hover:text-foreground/10">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="absolute bottom-3 left-4 font-mono text-xs text-accent">
              <span className="text-muted-foreground">{">"}</span> project_{String(i + 1).padStart(2, "0")}.py
            </div>
            <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/60 backdrop-blur transition-all duration-300 group-hover:border-accent/60">
              <ArrowUpRight className="h-4 w-4 text-foreground/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </div>
          </div>

          <h3 className="text-lg font-semibold leading-snug transition-colors group-hover:text-gradient">
            {p.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3 border-t border-border/40 pt-4 text-xs text-muted-foreground">
            <a
              href={(p as any).github ?? "https://github.com/nehaubale111"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-accent"
            >
              <Github className="h-3.5 w-3.5" /> Code
            </a>
            <span className="text-border">·</span>
            <a
              href={(p as any).github ?? "https://github.com/nehaubale111"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-accent"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Live
            </a>
          </div>
        </article>
      ))}
    </div>
  </Section>
);

export default Projects;