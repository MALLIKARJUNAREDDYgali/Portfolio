import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import chatbotImage from "@/assets/chatbot-project.jpg";
import bookRecommendationImage from "@/assets/book-recommendation.jpg";
import emojiDetectionImage from "@/assets/emoji-detection.jpg";

const ProjectsSection = () => {
  const projects = [
    {
      title: "GenAI-Powered Chatbot",
      description: "Built an intelligent chatbot using LLMs and prompt engineering, with a web-based UI for natural language processing capabilities.",
      tags: ["Python", "LLMs", "PromptEngineering", "WebApp"],
      image: chatbotImage,
      github: "https://github.com/MALLIKARJUNAREDDYgali/CHAT-BOT",
      demo: null
    },
    {
      title: "Book Recommendation System",
      description: "A machine learning system that recommends books using content-based filtering algorithms for personalized user experiences.",
      tags: ["MachineLearning", "Pandas", "Recommendation", "Python"],
      image: bookRecommendationImage,
      github: "https://github.com/MALLIKARJUNAREDDYgali/BOOK_RES",
      demo: null
    },
    {
      title: "Emoji Detection from Text",
      description: "NLP model that detects and classifies emojis based on sentiment and context using machine learning techniques.",
      tags: ["NLP", "ScikitLearn", "SentimentAnalysis", "Python"],
      image: emojiDetectionImage,
      github: "https://github.com/MALLIKARJUNAREDDYgali/emoji_detection",
      demo: null
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Featured <span className="bg-gradient-primary bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Here are some of my recent projects that showcase my skills in AI, ML, and full-stack development.
            Each project represents a learning journey and a step towards building better solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-floating transition-all duration-500 overflow-hidden border border-border/50 hover:border-primary/50 bg-card/80 backdrop-blur-sm hover:scale-105"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3 pt-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => window.open(project.github, '_blank')}
                  >
                    <Github className="h-4 w-4 mr-2" />
                    View Code
                  </Button>
                  {project.demo && (
                    <Button 
                      variant="default" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => window.open(project.demo, '_blank')}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Demo
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;