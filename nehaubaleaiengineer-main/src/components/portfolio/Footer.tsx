import { Github, Linkedin, Mail, Heart, Sparkles, ArrowUp } from "lucide-react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const Footer = () => (
  <footer className="relative mt-20 overflow-hidden border-t border-border/60 px-6 py-14 md:px-10">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
    <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

    <div className="container relative mx-auto">
      <div className="grid gap-10 md:grid-cols-3">
        {/* Brand */}
        <div>
          <a href="#home" className="inline-flex items-center gap-2 font-bold tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[image:var(--gradient-primary)] shadow-[var(--shadow-glow)]">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </span>
            <span className="text-gradient text-lg">Neha Ubale</span>
          </a>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Aspiring AIML engineer building intelligent, real-world solutions with Python, deep learning and generative AI.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">Explore</h4>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  → {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Socials */}
        <div className="md:text-right">
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">Connect</h4>
          <div className="mt-4 flex items-center gap-3 md:justify-end">
            <a aria-label="GitHub" href="https://github.com/nehaubale111" target="_blank" rel="noreferrer" className="glass glass-hover flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:text-accent">
              <Github className="h-4 w-4" />
            </a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/nehaubale/" target="_blank" rel="noreferrer" className="glass glass-hover flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:text-accent">
              <Linkedin className="h-4 w-4" />
            </a>
            <a aria-label="Email" href="mailto:nehaubale435@gmail.com" className="glass glass-hover flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:text-accent">
              <Mail className="h-4 w-4" />
            </a>
          </div>
          <a
            href="#home"
            className="mt-5 inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-accent"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center border-t border-border/50 pt-6 text-xs text-muted-foreground">
        <p className="inline-flex items-center gap-1">
          © {new Date().getFullYear()} Neha Ubale · All rights reserved
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;