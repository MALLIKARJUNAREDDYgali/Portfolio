import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Globe, Layers, Bot, Plug } from "lucide-react";

const ServicesSection = () => {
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

    const element = document.getElementById("services");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Globe,
      title: "Web Development",
      description:
        "Responsive, high-performance modern websites built with React, HTML, CSS, and JavaScript. Pixel-perfect designs that look stunning on every device and drive conversions.",
      features: ["Responsive Design", "Performance Optimized", "SEO Friendly", "Cross-Browser"],
      gradient: "from-purple-500 to-indigo-600",
      lightGradient: "from-purple-500/10 to-indigo-600/10",
    },
    {
      icon: Layers,
      title: "Full Stack Development",
      description:
        "Complete web applications with modern frontend frameworks, robust backend systems, and efficient database integration. From MVP to production-ready applications.",
      features: ["Frontend & Backend", "Database Design", "Authentication", "Deployment"],
      gradient: "from-blue-500 to-cyan-500",
      lightGradient: "from-blue-500/10 to-cyan-500/10",
    },
    {
      icon: Bot,
      title: "AI Application Development",
      description:
        "Intelligent AI-powered solutions including chatbots, recommendation systems, NLP applications, and automation tools that add real value to your business.",
      features: ["AI Chatbots", "Recommendation Engines", "NLP Solutions", "Automation"],
      gradient: "from-violet-500 to-purple-600",
      lightGradient: "from-violet-500/10 to-purple-600/10",
    },
    {
      icon: Plug,
      title: "API Development",
      description:
        "Secure, scalable, and well-documented REST APIs built using Node.js or Python. Clean architecture with proper error handling, authentication, and rate limiting.",
      features: ["REST APIs", "Authentication", "Documentation", "Rate Limiting"],
      gradient: "from-teal-500 to-emerald-500",
      lightGradient: "from-teal-500/10 to-emerald-500/10",
    },
  ];

  return (
    <section id="services" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/30 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 font-heading">
            My <span className="gradient-text">Services</span>
          </h2>
          <div className="section-divider mx-auto mb-6"></div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            End-to-end development services to bring your ideas to life — from
            beautiful frontends to intelligent AI systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                whileHover={{ y: -8 }}
              >
                <Card className="h-full glass-card border border-white/50 hover:border-primary/20 hover:shadow-floating transition-all duration-500 group overflow-hidden">
                  <CardContent className="p-8">
                    {/* Icon */}
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.lightGradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}
                    >
                      <IconComponent className="h-7 w-7 text-primary" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold mb-3 font-heading text-foreground group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-muted/50 text-muted-foreground border border-border/30"
                        >
                          {feature}
                        </span>
                      ))}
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

export default ServicesSection;
