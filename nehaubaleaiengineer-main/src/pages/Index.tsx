import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Education from "@/components/portfolio/Education";
import Experience from "@/components/portfolio/Experience";
import Skills from "@/components/portfolio/Skills";
import Services from "@/components/portfolio/Services";
import Projects from "@/components/portfolio/Projects";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

const Index = () => (
  <main className="relative min-h-screen overflow-hidden">
    <Navbar />
    <Hero />
    <About />
    <Education />
    <Experience />
    <Skills />
    <Services />
    <Projects />
    <Contact />
    <Footer />
  </main>
);

export default Index;
