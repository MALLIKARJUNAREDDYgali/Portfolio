import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import FreelanceSection from "@/components/FreelanceSection";
import ContactSection from "@/components/ContactSection";
import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

const Index = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="floating-blob"></div>
      <div className="floating-blob"></div>
      <div className="floating-blob"></div>

      <Navigation />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <FreelanceSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/30 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Brand */}
            <div>
              <div className="text-2xl font-bold font-heading mb-2">
                <span className="gradient-text">MRG</span>
                <span className="text-xs ml-1 text-muted-foreground font-sans font-normal tracking-wider uppercase">
                  Dev
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Full Stack Developer & AI Application Developer
              </p>
            </div>

            {/* Quick Links */}
            <div className="flex justify-center gap-8">
              {["About", "Services", "Projects", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    const el = document.querySelector(
                      `#${item.toLowerCase()}`
                    );
                    if (el)
                      el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Social */}
            <div className="flex justify-end gap-3">
              <a
                href="https://github.com/MALLIKARJUNAREDDYgali?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl glass-card border border-white/50 text-foreground/60 hover:text-primary hover:border-primary/20 transition-all duration-300"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com/in/gali-mallikarjuna-reddy-ab7225349"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl glass-card border border-white/50 text-foreground/60 hover:text-primary hover:border-primary/20 transition-all duration-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:malli9440514@gmail.com"
                className="p-2.5 rounded-xl glass-card border border-white/50 text-foreground/60 hover:text-primary hover:border-primary/20 transition-all duration-300"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="border-t border-border/20 mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
              © {new Date().getFullYear()} Mallikarjuna Reddy Gali. Built with{" "}
              <Heart className="h-3.5 w-3.5 text-red-400 fill-red-400" /> and
              modern web technologies.
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 z-50 p-3 rounded-xl bg-primary text-white shadow-floating hover:shadow-glow hover:scale-110 transition-all duration-300"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
};

export default Index;
