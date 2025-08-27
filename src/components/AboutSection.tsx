import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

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
    
    const element = document.getElementById('about');
    if (element) observer.observe(element);
    
    return () => observer.disconnect();
  }, []);

  const highlights = [
    { number: "8.3", label: "GPA", description: "Current Academic Performance" },
    { number: "4+", label: "Projects", description: "Built with passion" },
    { number: "2+", label: "Certifications", description: "Professional growth" },
    { number: "2026", label: "Graduation", description: "B.Tech completion" }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            About <span className="bg-gradient-primary bg-clip-text text-transparent">Me</span>
          </h2>
          <motion.div 
            className="w-24 h-1 bg-gradient-primary mx-auto mb-8"
            initial={{ width: 0 }}
            animate={isVisible ? { width: 96 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-card border-4 border-primary/10">
                <img 
                  src="/lovable-uploads/59e5f27c-92b0-4cbf-8f41-35f4218e9d11.png"
                  alt="Mallikarjuna at work"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-secondary rounded-full opacity-20 animate-float"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-primary rounded-full opacity-30 animate-float" style={{animationDelay: '1s'}}></div>
            </div>
          </div>

          {/* About Text */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a dedicated and motivated software development student with a passion for building 
                intelligent systems and beautiful web experiences. Currently pursuing B.Tech in AI & ML 
                at CMR University, I love solving real-world problems with code and creativity.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My learning journey blends curiosity with a strong foundation in programming and 
                problem-solving. I'm particularly fascinated by the intersection of artificial 
                intelligence and practical applications that can make a difference in people's lives.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I'm not coding, you'll find me exploring the latest developments in GenAI, 
                contributing to open-source projects, or experimenting with new technologies and frameworks.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {["Problem Solver", "Team Player", "Quick Learner", "Detail Oriented"].map((trait) => (
                <span 
                  key={trait}
                  className="px-4 py-2 bg-gradient-primary text-primary-foreground rounded-full text-sm font-medium"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
            >
              <Card className="text-center p-6 hover:shadow-soft transition-all duration-300 border border-border/50 h-full">
                <CardContent className="p-0">
                  <motion.div 
                    className="text-3xl lg:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2"
                    initial={{ scale: 0 }}
                    animate={isVisible ? { scale: 1 } : {}}
                    transition={{ 
                      type: "spring", 
                      stiffness: 300, 
                      delay: 1.5 + index * 0.1 
                    }}
                  >
                    {item.number}
                  </motion.div>
                  <div className="text-lg font-semibold text-foreground mb-1">
                    {item.label}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {item.description}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;