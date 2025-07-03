import { Card, CardContent } from "@/components/ui/card";

const EducationSection = () => {
  const education = [
    {
      degree: "B.Tech - Computer Science & Engineering (AI & ML)",
      institution: "CMR University, Bangalore",
      period: "2022 - 2026",
      grade: "GPA: 8.3",
      description: "Specializing in Artificial Intelligence and Machine Learning with focus on practical applications and modern development practices.",
      icon: "🎓"
    },
    {
      degree: "Intermediate",
      institution: "Kamala Jr College",
      period: "2020 - 2022",
      grade: "69.9%",
      description: "Completed intermediate education with Mathematics, Physics, and Chemistry, building strong analytical foundations.",
      icon: "📚"
    },
    {
      degree: "10th Standard",
      institution: "Narayana Techno School",
      period: "2019 - 2020",
      grade: "99%",
      description: "Achieved exceptional academic performance with consistent excellence across all subjects.",
      icon: "🏆"
    }
  ];

  return (
    <section id="education" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Educational <span className="bg-gradient-primary bg-clip-text text-transparent">Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            My academic path has been focused on building strong foundations in computer science 
            and specializing in the exciting fields of AI and machine learning.
          </p>
        </div>

        <div className="space-y-8">
          {education.map((item, index) => (
            <Card 
              key={index} 
              className="hover:shadow-card transition-all duration-300 border border-border/50 hover:border-primary/20"
            >
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-2xl">
                      {item.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-grow space-y-2">
                    <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-2">
                      <div>
                        <h3 className="text-xl lg:text-2xl font-bold text-foreground">
                          {item.degree}
                        </h3>
                        <p className="text-lg text-primary font-semibold">
                          {item.institution}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold bg-gradient-secondary bg-clip-text text-transparent">
                          {item.grade}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {item.period}
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mt-3">
                      {item.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;