import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Code2, Cpu, Globe2, Users } from "lucide-react";

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("about");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const highlights = [
    { number: "10+", label: "Projects Built", icon: Code2, description: "End-to-end applications" },
    { number: "5+", label: "Happy Clients", icon: Users, description: "Startups & businesses" },
    { number: "15+", label: "Technologies", icon: Cpu, description: "Modern tech stack" },
    { number: "2+", label: "Years Coding", icon: Globe2, description: "Continuous learning" },
  ];

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 font-heading">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="section-divider mx-auto mb-6"></div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Transforming ideas into powerful digital solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            className="lg:col-span-2 flex justify-center"
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <div className="w-72 h-80 lg:w-80 lg:h-96 rounded-3xl overflow-hidden shadow-elevated border border-white/50">
                <img
                  src="/lovable-uploads/59e5f27c-92b0-4cbf-8f41-35f4218e9d11.png"
                  alt="Mallikarjuna Reddy Gali - Full Stack Developer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 w-28 h-28 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 -z-10" />
              <div className="absolute -top-4 -left-4 w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/10 to-primary/10 -z-10" />
            </div>
          </motion.div>

          {/* About Text */}
          <motion.div
            className="lg:col-span-3 space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="space-y-5">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a <span className="font-semibold text-foreground">Full Stack Developer</span> and{" "}
                <span className="font-semibold text-foreground">AI Application Developer</span> specializing
                in building modern web applications, AI-powered tools, and scalable backend systems
                that solve real-world problems for businesses and startups.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With expertise in <span className="text-primary font-medium">React, Python, Node.js, MySQL, Machine Learning, and REST APIs</span>,
                I deliver high-quality, production-ready solutions that are clean, maintainable, and built
                to scale. From concept to deployment, I handle the entire development lifecycle.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My approach combines strong problem-solving skills with a keen eye for design and user
                experience. I'm passionate about building real-world products that make a measurable
                impact — whether it's an AI-powered recommendation engine, a full-stack SaaS application,
                or a robust API backend.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {[
                "Problem Solver",
                "Clean Code Advocate",
                "Quick Turnaround",
                "Client-Focused",
                "Scalable Architecture",
              ].map((trait) => (
                <span
                  key={trait}
                  className="px-4 py-2 rounded-full text-sm font-medium glass-card border border-primary/10 text-foreground/80 hover:border-primary/30 hover:text-primary transition-all duration-300"
                >
                  {trait}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {highlights.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <Card className="text-center p-6 glass-card hover:shadow-floating transition-all duration-500 border border-white/50 hover:border-primary/20 h-full">
                  <CardContent className="p-0 flex flex-col items-center">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <motion.div
                      className="text-3xl lg:text-4xl font-bold gradient-text mb-1 font-heading"
                      initial={{ scale: 0 }}
                      animate={isVisible ? { scale: 1 } : {}}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        delay: 1 + index * 0.1,
                      }}
                    >
                      {item.number}
                    </motion.div>
                    <div className="text-sm font-semibold text-foreground mb-1">
                      {item.label}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item.description}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;