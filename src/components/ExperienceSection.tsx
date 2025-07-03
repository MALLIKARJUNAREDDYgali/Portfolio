import { Card, CardContent } from "@/components/ui/card";

const ExperienceSection = () => {
  const experiences = [
    {
      title: "AI/ML Research & Development",
      company: "Academic Projects",
      period: "2023 - Present",
      description: "Working on cutting-edge AI projects including chatbot development, recommendation systems, and NLP applications. Gained hands-on experience with modern ML frameworks and deployment strategies.",
      technologies: ["Python", "TensorFlow", "Pandas", "Scikit-learn"]
    },
    {
      title: "Full Stack Development",
      company: "Personal Projects",
      period: "2022 - Present", 
      description: "Built multiple web applications using modern frameworks. Focused on creating responsive, user-friendly interfaces and robust backend systems.",
      technologies: ["React", "Node.js", "HTML", "CSS", "MySQL"]
    },
    {
      title: "Data Science & Analytics",
      company: "Certification Projects",
      period: "2023 - 2024",
      description: "Completed comprehensive data science certification with real-world projects. Specialized in data preprocessing, visualization, and machine learning model development.",
      technologies: ["Python", "Jupyter", "Pandas", "Matplotlib", "SQL"]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Experience & <span className="bg-gradient-primary bg-clip-text text-transparent">Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Experience Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-card">
                <img 
                  src="/lovable-uploads/90cd5843-a9cd-49ea-9051-76810f4ee74e.png"
                  alt="Mallikarjuna exploring technology"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-2xl"></div>
            </div>
          </div>

          {/* Experience Content */}
          <div className="order-1 lg:order-2 space-y-6">
            {experiences.map((exp, index) => (
              <Card key={index} className="hover:shadow-soft transition-all duration-300 border border-border/50">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{exp.title}</h3>
                      <p className="text-primary font-semibold">{exp.company}</p>
                    </div>
                    <span className="text-sm text-muted-foreground">{exp.period}</span>
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;