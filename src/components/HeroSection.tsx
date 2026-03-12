import { Button } from "@/components/ui/button";
import { Github, Linkedin, ArrowDown, Sparkles, Mail, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const HeroSection = () => {
  const [displayedText, setDisplayedText] = useState("");
  const fullName = "Mallikarjuna Reddy Gali";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullName.length) {
        setDisplayedText(fullName.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 80);

    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24 relative overflow-hidden mesh-bg">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(258 90% 60% / 0.04) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              background: i % 2 === 0 
                ? 'hsl(258 90% 60% / 0.3)' 
                : 'hsl(200 95% 55% / 0.3)',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-30, -80],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Text Content */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-foreground/70">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-status-pulse"></span>
              Available for Freelance Work
            </div>
          </motion.div>

          <div className="space-y-5">
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] font-heading tracking-tight">
              Hi, I'm{" "}
              <span className="gradient-text">
                {displayedText}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block ml-0.5"
                >
                  |
                </motion.span>
              </span>
              <motion.span
                className="inline-block ml-2"
                animate={{
                  rotate: [0, 14, -8, 14, -4, 10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 4,
                }}
              >
                👋
              </motion.span>
            </h1>

            <motion.p
              className="text-xl lg:text-2xl text-muted-foreground font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2, duration: 0.8 }}
            >
              <span className="gradient-text-accent font-semibold">Full Stack Developer</span>
              {" "}|{" "}
              <span className="gradient-text font-semibold">AI Application Developer</span>
            </motion.p>

            <motion.p
              className="text-lg text-muted-foreground leading-relaxed max-w-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.6, duration: 0.8 }}
            >
              I build modern web applications, AI-powered tools, and scalable full-stack
              solutions for startups and businesses. I specialize in React, Python, Node.js,
              AI integrations, and modern web technologies.
            </motion.p>
          </div>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 0.8 }}
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant="hero"
                size="lg"
                className="group text-base px-8 py-6"
                onClick={() => scrollToSection("#contact")}
              >
                <Mail className="h-5 w-5 mr-2" />
                Hire Me
                <Sparkles className="h-4 w-4 ml-2 opacity-70 group-hover:opacity-100 transition-opacity" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                size="lg"
                className="text-base px-8 py-6 border-border/50 hover:border-primary/30 hover:bg-primary/5"
                onClick={() => scrollToSection("#projects")}
              >
                <Eye className="h-5 w-5 mr-2" />
                View Projects
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <a
                href="/lovable-uploads/99275c1e-7adf-4174-a6be-13bd97a10794.png"
                download="Mallikarjuna_Reddy_Gali_Resume.png"
                target="_blank"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="text-base px-8 py-6 border-border/50 hover:border-primary/30 hover:bg-primary/5"
                >
                  <ArrowDown className="h-5 w-5 mr-2" />
                  Download Resume
                </Button>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="flex gap-3 pt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.5, duration: 0.8 }}
          >
            <motion.a
              href="https://github.com/MALLIKARJUNAREDDYgali?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 glass-card rounded-xl text-foreground/60 hover:text-primary hover:shadow-soft transition-all duration-300"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="h-5 w-5" />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/gali-mallikarjuna-reddy-ab7225349"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 glass-card rounded-xl text-foreground/60 hover:text-primary hover:shadow-soft transition-all duration-300"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Linkedin className="h-5 w-5" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          className="flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="relative">
            {/* Decorative ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, hsl(258 90% 60% / 0.2), hsl(200 95% 55% / 0.2), hsl(270 85% 68% / 0.2), hsl(258 90% 60% / 0.2))',
                padding: '3px',
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-full h-full rounded-full bg-background" />
            </motion.div>

            <motion.div
              className="w-72 h-72 lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden border-4 border-white/50 shadow-elevated relative z-10"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img
                src="/lovable-uploads/ceea7a8a-7ecc-4608-97a7-08bb6f19be4e.png"
                alt="Mallikarjuna Reddy Gali - Full Stack Developer & AI Developer"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating badges */}
            <motion.div
              className="absolute -top-4 -right-4 glass-card rounded-2xl px-4 py-3 shadow-card z-20"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">⚛️</span>
                <span className="text-sm font-semibold text-foreground">React</span>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-2 -left-6 glass-card rounded-2xl px-4 py-3 shadow-card z-20"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">🤖</span>
                <span className="text-sm font-semibold text-foreground">AI / ML</span>
              </div>
            </motion.div>

            <motion.div
              className="absolute top-1/2 -right-10 glass-card rounded-2xl px-4 py-3 shadow-card z-20"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">🐍</span>
                <span className="text-sm font-semibold text-foreground">Python</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
      >
        <span className="text-xs text-muted-foreground font-medium tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 bg-primary rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;