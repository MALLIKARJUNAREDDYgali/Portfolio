import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Briefcase, Calendar } from "lucide-react";

const ExperienceSection = () => {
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

    const element = document.getElementById("experience");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      title: "AI/ML Research & Development Intern",
      company: "Academic Research Projects",
      period: "2023 — Present",
      description:
        "Working on cutting-edge AI projects including chatbot development with LLMs, recommendation systems using collaborative and content-based filtering, and NLP applications for text analysis. Built production-quality ML models with proper evaluation pipelines and deployment strategies.",
      technologies: ["Python", "TensorFlow", "Scikit-learn", "NLP", "LLMs"],
      type: "internship",
    },
    {
      title: "Full Stack Developer",
      company: "Freelance & Personal Projects",
      period: "2022 — Present",
      description:
        "Designed and developed multiple full-stack web applications using modern frameworks and tools. Created responsive, user-friendly interfaces with React and robust backend systems with Node.js and Python. Handled database design, API integration, authentication, and cloud deployment for real-world applications.",
      technologies: ["React", "Node.js", "Express", "MySQL", "MongoDB", "REST APIs"],
      type: "fullstack",
    },
    {
      title: "Data Science & Analytics",
      company: "Certification & Applied Projects",
      period: "2023 — 2024",
      description:
        "Completed comprehensive data science certification with hands-on real-world projects. Specialized in data preprocessing, visualization, statistical analysis, and machine learning model development. Built end-to-end data pipelines from data collection to actionable insights.",
      technologies: ["Python", "Pandas", "Matplotlib", "SQL", "Jupyter", "Data Visualization"],
      type: "datascience",
    },
  ];

  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 font-heading">
            Experience & <span className="gradient-text">Journey</span>
          </h2>
          <div className="section-divider mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Building real-world solutions through continuous learning and hands-on development
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-primary/10 to-transparent transform md:-translate-x-px" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary shadow-glow transform -translate-x-[7px] md:-translate-x-[8px] mt-8 z-10">
                  <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20" />
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <div className="pl-8 md:pl-0 md:w-1/2">
                  <Card className="glass-card border border-white/50 hover:border-primary/20 hover:shadow-floating transition-all duration-500 group">
                    <CardContent className="p-7">
                      {/* Period badge */}
                      <div className="flex items-center gap-2 mb-4">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium text-primary">
                          {exp.period}
                        </span>
                      </div>

                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Briefcase className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors font-heading">
                            {exp.title}
                          </h3>
                          <p className="text-sm font-medium text-muted-foreground">
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      <p className="text-muted-foreground leading-relaxed mb-5 text-sm">
                        {exp.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-primary/5 text-primary/80 rounded-md text-xs font-medium border border-primary/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;