import { Card, CardContent } from "@/components/ui/card";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "Java", level: 85 },
        { name: "HTML", level: 95 },
        { name: "CSS", level: 90 },
        { name: "SQL", level: 80 }
      ]
    },
    {
      title: "Tools & Technologies",
      skills: [
        { name: "Git", level: 85 },
        { name: "Google Colab", level: 90 },
        { name: "MySQL", level: 80 },
        { name: "Jupyter Notebook", level: 90 },
        { name: "VS Code", level: 95 }
      ]
    },
    {
      title: "Soft Skills",
      skills: [
        { name: "Leadership", level: 85 },
        { name: "Teamwork", level: 90 },
        { name: "Time Management", level: 85 },
        { name: "Adaptability", level: 90 },
        { name: "Communication", level: 85 }
      ]
    }
  ];

  const interests = [
    { title: "Full Stack Development", icon: "🌐" },
    { title: "Artificial Intelligence", icon: "🤖" },
    { title: "Machine Learning", icon: "🧠" },
    { title: "Generative AI", icon: "✨" }
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Skills & <span className="bg-gradient-primary bg-clip-text text-transparent">Interests</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-soft transition-all duration-300 border border-border/50">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-6 text-center">{category.title}</h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div 
                          className="bg-gradient-primary h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Interests Section */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-8">
            Areas of <span className="bg-gradient-secondary bg-clip-text text-transparent">Interest</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {interests.map((interest, index) => (
              <Card 
                key={index} 
                className="text-center p-6 hover:shadow-soft transition-all duration-300 hover:scale-105 border border-border/50 group"
              >
                <CardContent className="p-0">
                  <div className="text-4xl mb-4 group-hover:animate-bounce">{interest.icon}</div>
                  <h4 className="font-semibold text-sm leading-tight">{interest.title}</h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-center mb-8">
            <span className="bg-gradient-primary bg-clip-text text-transparent">Certifications</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="hover:shadow-soft transition-all duration-300 border border-border/50">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🐍</span>
                </div>
                <h4 className="text-lg font-bold mb-2">Python & DSA</h4>
                <p className="text-muted-foreground">Udemy</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-soft transition-all duration-300 border border-border/50">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h4 className="text-lg font-bold mb-2">Full Stack Data Science</h4>
                <p className="text-muted-foreground">Professional Certification</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;