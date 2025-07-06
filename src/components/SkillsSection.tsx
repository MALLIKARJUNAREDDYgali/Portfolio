import { Card, CardContent } from "@/components/ui/card";

const SkillsSection = () => {
  const techSkills = [
    { 
      name: "Python", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" 
    },
    { 
      name: "Java", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" 
    },
    { 
      name: "HTML", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" 
    },
    { 
      name: "CSS", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" 
    },
    { 
      name: "SQL", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" 
    }
  ];

  const tools = [
    { 
      name: "Git", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" 
    },
    { 
      name: "Google Colab", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" 
    },
    { 
      name: "Jupyter", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" 
    },
    { 
      name: "MySQL", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" 
    }
  ];

  const interests = [
    { title: "Full Stack Development", icon: "🌐", color: "bg-gradient-primary" },
    { title: "Artificial Intelligence", icon: "🤖", color: "bg-gradient-secondary" },
    { title: "Machine Learning", icon: "🧠", color: "bg-gradient-primary" },
    { title: "Generative AI", icon: "✨", color: "bg-gradient-secondary" }
  ];

  // Duplicate skills for seamless loop
  const duplicatedSkills = [...techSkills, ...techSkills];
  const duplicatedTools = [...tools, ...tools];

  return (
    <section id="skills" className="py-20 px-4 relative overflow-hidden">
      {/* Floating background blobs */}
      <div className="floating-blob"></div>
      <div className="floating-blob"></div>
      <div className="floating-blob"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Skills & <span className="bg-gradient-primary bg-clip-text text-transparent">Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I work with to create amazing digital experiences
          </p>
        </div>

        {/* Programming Languages */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-center mb-8">
            <span className="bg-gradient-primary bg-clip-text text-transparent">Programming Languages</span>
          </h3>
          <div className="relative overflow-hidden">
            <div className="flex space-x-12 skills-carousel">
              {duplicatedSkills.map((skill, index) => (
                <div 
                  key={index}
                  className="flex-shrink-0 group cursor-pointer"
                >
                  <div className="flex flex-col items-center space-y-4 p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:shadow-floating hover:scale-110 hover:border-primary/50 transition-all duration-500">
                    <div className="relative">
                      <img 
                        src={skill.icon} 
                        alt={skill.name}
                        className="w-16 h-16 transition-all duration-500 group-hover:rotate-12 filter drop-shadow-lg group-hover:drop-shadow-xl"
                      />
                      <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 rounded-full transition-opacity duration-300"></div>
                    </div>
                    <span className="text-sm font-medium text-center group-hover:text-primary transition-colors duration-300">
                      {skill.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tools & Technologies */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-center mb-8">
            <span className="bg-gradient-secondary bg-clip-text text-transparent">Tools & Technologies</span>
          </h3>
          <div className="relative overflow-hidden">
            <div className="flex space-x-12 skills-carousel" style={{ animationDelay: '-10s' }}>
              {duplicatedTools.map((tool, index) => (
                <div 
                  key={index}
                  className="flex-shrink-0 group cursor-pointer"
                >
                  <div className="flex flex-col items-center space-y-4 p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:shadow-floating hover:scale-110 hover:border-accent/50 transition-all duration-500">
                    <div className="relative">
                      <img 
                        src={tool.icon} 
                        alt={tool.name}
                        className="w-16 h-16 transition-all duration-500 group-hover:rotate-12 filter drop-shadow-lg group-hover:drop-shadow-xl"
                      />
                      <div className="absolute inset-0 bg-gradient-secondary opacity-0 group-hover:opacity-20 rounded-full transition-opacity duration-300"></div>
                    </div>
                    <span className="text-sm font-medium text-center group-hover:text-accent transition-colors duration-300">
                      {tool.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interests Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12">
            Areas of <span className="bg-gradient-secondary bg-clip-text text-transparent">Interest</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {interests.map((interest, index) => (
              <Card 
                key={index} 
                className="text-center p-6 hover:shadow-floating transition-all duration-500 hover:scale-110 border border-border/50 group hover:border-primary/50 bg-card/60 backdrop-blur-sm"
              >
                <CardContent className="p-0">
                  <div className={`w-16 h-16 ${interest.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-500 shadow-lg`}>
                    <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{interest.icon}</span>
                  </div>
                  <h4 className="font-semibold text-sm leading-tight group-hover:text-primary transition-colors duration-300">{interest.title}</h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="bg-gradient-primary bg-clip-text text-transparent">Certifications</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-floating transition-all duration-500 border border-border/50 group hover:scale-105 hover:border-primary/50 bg-card/60 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-500 shadow-lg">
                  <span className="text-3xl group-hover:scale-110 transition-transform duration-300">🐍</span>
                </div>
                <h4 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">Python & DSA</h4>
                <p className="text-muted-foreground">Udemy Certification</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-floating transition-all duration-500 border border-border/50 group hover:scale-105 hover:border-accent/50 bg-card/60 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-secondary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-500 shadow-lg">
                  <span className="text-3xl group-hover:scale-110 transition-transform duration-300">📊</span>
                </div>
                <h4 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors duration-300">Full Stack Data Science</h4>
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