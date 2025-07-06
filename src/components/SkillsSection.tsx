import { Card, CardContent } from "@/components/ui/card";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { 
          name: "Python", 
          level: 90, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" 
        },
        { 
          name: "Java", 
          level: 85, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" 
        },
        { 
          name: "HTML", 
          level: 95, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" 
        },
        { 
          name: "CSS", 
          level: 90, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" 
        },
        { 
          name: "SQL", 
          level: 80, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" 
        }
      ]
    },
    {
      title: "Tools & Technologies",
      skills: [
        { 
          name: "Git", 
          level: 85, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" 
        },
        { 
          name: "Google Colab", 
          level: 90, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" 
        },
        { 
          name: "MySQL", 
          level: 80, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" 
        },
        { 
          name: "Jupyter", 
          level: 90, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" 
        },
        { 
          name: "VS Code", 
          level: 95, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" 
        }
      ]
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        { 
          name: "TensorFlow", 
          level: 75, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" 
        },
        { 
          name: "Pandas", 
          level: 85, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" 
        },
        { 
          name: "React", 
          level: 70, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" 
        },
        { 
          name: "Node.js", 
          level: 65, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" 
        },
        { 
          name: "Docker", 
          level: 60, 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" 
        }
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
            <Card key={index} className="hover:shadow-card transition-all duration-500 border border-border/50 hover:border-primary/30 group hover:scale-105">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-6 text-center group-hover:text-primary transition-colors duration-300">{category.title}</h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="relative group">
                            <img 
                              src={skill.icon} 
                              alt={skill.name}
                              className="w-8 h-8 transition-all duration-500 transform group-hover:rotate-180 group-hover:scale-110 drop-shadow-lg hover:drop-shadow-xl"
                              style={{
                                filter: 'drop-shadow(0 4px 8px rgba(99, 102, 241, 0.3))'
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 rounded-full transition-opacity duration-300"></div>
                          </div>
                          <span className="text-sm font-medium">{skill.name}</span>
                        </div>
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
                className="text-center p-6 hover:shadow-glow transition-all duration-500 hover:scale-110 border border-border/50 group hover:border-primary/50 bg-gradient-to-br from-background to-muted/20"
              >
                <CardContent className="p-0">
                  <div className="text-4xl mb-4 group-hover:animate-pulse transform group-hover:rotate-12 transition-transform duration-300">{interest.icon}</div>
                  <h4 className="font-semibold text-sm leading-tight group-hover:text-primary transition-colors duration-300">{interest.title}</h4>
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
            <Card className="hover:shadow-glow transition-all duration-500 border border-border/50 group hover:scale-105 hover:border-primary/30">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-180 transition-transform duration-500 shadow-lg">
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-300">🐍</span>
                </div>
                <h4 className="text-lg font-bold mb-2">Python & DSA</h4>
                <p className="text-muted-foreground">Udemy</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-glow transition-all duration-500 border border-border/50 group hover:scale-105 hover:border-primary/30">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-180 transition-transform duration-500 shadow-lg">
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-300">📊</span>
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