import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, Linkedin, Github, Send, MapPin, Sparkles } from "lucide-react";
import Section from "./Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

const contacts = [
  { icon: Mail, label: "Email", value: "nehaubale435@gmail.com", href: "mailto:nehaubale435@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 93226 21144", href: "tel:+919322621144" },
  { icon: Linkedin, label: "LinkedIn", value: "/in/nehaubale", href: "https://www.linkedin.com/in/nehaubale/" },
  { icon: Github, label: "GitHub", value: "@nehaubale111", href: "https://github.com/nehaubale111" },
];

const EMAILJS_SERVICE_ID = "service_bogy7fm";
const EMAILJS_TEMPLATE_ID = "template_sfzsf3r";
const EMAILJS_PUBLIC_KEY = "I8_9BAt6tjyyToNs0";

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    setSubmitting(true);
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      toast({ title: "Message sent ✨", description: "Thanks! I'll get back to you soon." });
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      toast({
        title: "Failed to send",
        description: "Something went wrong. Please try again or email me directly.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<>Let's build something <span className="text-gradient">intelligent</span></>}
      description="Have an idea, opportunity, or collaboration in mind? Drop a message."
    >
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
        <div className="space-y-4 animate-fade-up">
          {/* Availability card */}
          <div className="glass relative overflow-hidden rounded-2xl p-6">
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-accent/15 blur-3xl" />
            <div className="relative flex items-start gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-accent">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                </span>
              </div>
              <div>
                <h3 className="font-semibold">Open to work</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Looking for full-time AIML roles & collaborations. Open to WFO, Remote & Hybrid.
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-accent" /> Based in India
                </p>
              </div>
            </div>
          </div>

          {contacts.map(({ icon: Icon, label, value, href }, i) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="glass glass-hover group relative flex items-center gap-4 overflow-hidden rounded-2xl p-5 animate-fade-up"
              style={{ animationDelay: `${(i + 1) * 70}ms` }}
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-primary/10 blur-3xl transition-all duration-500 group-hover:bg-accent/20" />
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[image:var(--gradient-primary)] shadow-[var(--shadow-glow)]">
                <Icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="relative min-w-0 flex-1">
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
                <div className="truncate font-medium">{value}</div>
              </div>
              <Send className="relative h-4 w-4 text-muted-foreground/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </a>
          ))}
        </div>

        <form
          ref={formRef}
          onSubmit={onSubmit}
          className="glass relative overflow-hidden rounded-3xl p-6 md:p-8 space-y-4 animate-fade-up"
          style={{ animationDelay: "120ms" }}
        >
          {/* Decorative glows */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-primary/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />

          {/* Corner brackets */}
          <div className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-accent/60 rounded-tl-lg" />
          <div className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-primary/60 rounded-tr-lg" />
          <div className="pointer-events-none absolute left-3 bottom-3 h-5 w-5 border-l-2 border-b-2 border-primary/60 rounded-bl-lg" />
          <div className="pointer-events-none absolute right-3 bottom-3 h-5 w-5 border-r-2 border-b-2 border-accent/60 rounded-br-lg" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-primary">
              <Sparkles className="h-3 w-3" /> Send a message
            </div>
            <h3 className="mt-3 text-xl font-semibold">Let's connect</h3>
            <p className="mt-1 text-sm text-muted-foreground">I usually respond within 24 hours.</p>
          </div>

          <div className="relative grid gap-4 sm:grid-cols-2">
            <Input required name="from_name" placeholder="Your name" className="h-12 border-border bg-secondary/40 focus-visible:ring-primary/40" />
            <Input required type="email" name="from_email" placeholder="Your email" className="h-12 border-border bg-secondary/40 focus-visible:ring-primary/40" />
          </div>
          <Input name="subject" placeholder="Subject" className="h-12 border-border bg-secondary/40 focus-visible:ring-primary/40 relative" />
          <Textarea required name="message" placeholder="Your message..." rows={6} className="border-border bg-secondary/40 focus-visible:ring-primary/40 relative" />
          <Button type="submit" variant="hero" size="xl" className="relative w-full" disabled={submitting}>
            {submitting ? "Sending..." : (<>Send Message <Send className="ml-1 h-4 w-4" /></>)}
          </Button>
        </form>
      </div>
    </Section>
  );
};

export default Contact;