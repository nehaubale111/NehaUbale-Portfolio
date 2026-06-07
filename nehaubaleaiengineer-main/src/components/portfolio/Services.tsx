import { BrainCircuit, BarChart3, Eye, Sparkles, Server, ArrowUpRight } from "lucide-react";
import Section from "./Section";

const services = [
  { icon: BrainCircuit, title: "AI/ML Model Development", text: "Building and evaluating machine learning and deep learning models for real-world problems." },
  { icon: BarChart3, title: "Data Science & Analysis", text: "Data cleaning, preprocessing, EDA, visualization and insight generation." },
  { icon: Eye, title: "Computer Vision", text: "Image detection, text extraction, and classification systems." },
  { icon: Sparkles, title: "Generative AI & RAG", text: "Context-aware AI systems using LLMs, embeddings, and retrieval pipelines." },
  { icon: Server, title: "Python Backend & APIs", text: "Flask / FastAPI based APIs powering data-driven applications." },
];

const Services = () => (
  <Section
    id="services"
    eyebrow="Services"
    title={<>What I <span className="text-gradient">offer</span></>}
    description="End-to-end AI engineering — from data to deployed intelligent systems."
  >
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map(({ icon: Icon, title, text }, i) => (
        <div
          key={title}
          className="glass glass-hover group relative overflow-hidden rounded-2xl p-7 animate-fade-up"
          style={{ animationDelay: `${i * 70}ms` }}
        >
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-all duration-500 group-hover:bg-accent/20" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <ArrowUpRight className="absolute right-5 top-5 h-5 w-5 text-muted-foreground/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          <div className="relative">
            <div className="relative inline-flex">
              <div className="absolute inset-0 -m-0.5 rounded-xl bg-[image:var(--gradient-primary)] opacity-40 blur-md transition-opacity duration-500 group-hover:opacity-70" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[image:var(--gradient-primary)] shadow-[var(--shadow-glow)]">
                <Icon className="h-5 w-5 text-primary-foreground" />
              </div>
            </div>
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            <div className="mt-6 flex items-center justify-between border-t border-border/40 pt-4">
              <span className="font-mono text-[11px] text-accent/80">0{i + 1} / 0{services.length}</span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground/70">Service</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export default Services;