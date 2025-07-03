import { Card, CardContent } from "@/components/ui/card";

const AboutSection = () => {
  const highlights = [
    { number: "8.3", label: "GPA", description: "Current Academic Performance" },
    { number: "4+", label: "Projects", description: "Built with passion" },
    { number: "2+", label: "Certifications", description: "Professional growth" },
    { number: "2026", label: "Graduation", description: "B.Tech completion" }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            About <span className="bg-gradient-primary bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Text */}
          <div className="space-y-6">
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

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-soft transition-all duration-300 border border-border/50">
                <CardContent className="p-0">
                  <div className="text-3xl lg:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                    {item.number}
                  </div>
                  <div className="text-lg font-semibold text-foreground mb-1">
                    {item.label}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {item.description}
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

export default AboutSection;