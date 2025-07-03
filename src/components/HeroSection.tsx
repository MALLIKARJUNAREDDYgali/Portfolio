import { Button } from "@/components/ui/button";
import { Github, Linkedin } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-hero px-4 py-20">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Hi, I'm{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Mallikarjuna Reddy Gali
              </span>
              <span className="inline-block animate-float"> 👋</span>
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl">
              Aspiring Software Developer | GenAI Enthusiast | Full Stack Explorer
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl">
              B.Tech student passionate about building intelligent systems and beautiful web experiences. 
              Currently exploring the fascinating world of AI & ML at CMR University.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button variant="hero" size="lg" className="group">
              Download Resume
              <svg 
                className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </Button>
            <Button variant="outline" size="lg">
              View Projects
            </Button>
          </div>

          <div className="flex gap-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 border border-border rounded-full hover:bg-accent transition-colors hover:shadow-soft"
            >
              <Github className="h-6 w-6" />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 border border-border rounded-full hover:bg-accent transition-colors hover:shadow-soft"
            >
              <Linkedin className="h-6 w-6" />
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/20 shadow-glow animate-glow">
              <img 
                src="/lovable-uploads/ceea7a8a-7ecc-4608-97a7-08bb6f19be4e.png"
                alt="Mallikarjuna Reddy Gali"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-primary rounded-full animate-float opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-secondary rounded-full animate-float opacity-30" style={{animationDelay: '1s'}}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;