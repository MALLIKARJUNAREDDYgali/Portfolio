import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import chatbotImage from "@/assets/chatbot-project.jpg";
import bookRecommendationImage from "@/assets/book-recommendation.jpg";
import emojiDetectionImage from "@/assets/emoji-detection.jpg";

const ProjectsSection = () => {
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

    const element = document.getElementById("projects");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "AI-Powered Chatbot",
      description:
        "An intelligent chatbot built using NLP and Large Language Models that answers user questions, automates customer support, and provides natural conversational experiences. Features prompt engineering and web-based UI.",
      tags: ["Python", "NLP", "LLMs", "Prompt Engineering", "Web App"],
      image: chatbotImage,
      github: "https://github.com/MALLIKARJUNAREDDYgali/CHAT-BOT",
      demo: null,
      featured: true,
    },
    {
      title: "Book Recommendation System",
      description:
        "A machine learning model that recommends books based on user preferences using content-based filtering algorithms. Features personalized recommendations, search functionality, and an intuitive user interface.",
      tags: ["Machine Learning", "Python", "Pandas", "Scikit-learn", "Recommendation"],
      image: bookRecommendationImage,
      github: "https://github.com/MALLIKARJUNAREDDYgali/BOOK_RES",
      demo: null,
      featured: true,
    },
    {
      title: "Emotion Detection from Text",
      description:
        "An AI system that detects and classifies emotions from text using advanced NLP techniques. Performs sentiment analysis and emotion classification with high accuracy using machine learning models.",
      tags: ["NLP", "Scikit-learn", "Sentiment Analysis", "Python", "ML"],
      image: emojiDetectionImage,
      github: "https://github.com/MALLIKARJUNAREDDYgali/emoji_detection",
      demo: null,
      featured: true,
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/20 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 font-heading">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="section-divider mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-world projects showcasing my expertise in AI, machine learning,
            and full-stack development. Each project solves a genuine problem.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              whileHover={{ y: -8 }}
            >
              <Card className="h-full glass-card border border-white/50 hover:border-primary/20 hover:shadow-floating transition-all duration-500 group overflow-hidden flex flex-col">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Hover overlay buttons */}
                  <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/90 backdrop-blur-sm rounded-xl text-foreground hover:text-primary shadow-lg"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github className="h-5 w-5" />
                    </motion.a>
                    {project.demo && (
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white/90 backdrop-blur-sm rounded-xl text-foreground hover:text-primary shadow-lg"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink className="h-5 w-5" />
                      </motion.a>
                    )}
                  </div>

                  {/* Featured badge */}
                  {project.featured && (
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary text-white shadow-lg">
                        Featured
                      </span>
                    </div>
                  )}
                </div>

                <CardContent className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-3 font-heading group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed mb-5 flex-1 text-sm">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-primary/5 text-primary/80 rounded-md text-xs font-medium border border-primary/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-border/50 hover:border-primary/30 hover:bg-primary/5 group/btn"
                      onClick={() =>
                        window.open(project.github, "_blank")
                      }
                    >
                      <Github className="h-4 w-4 mr-2" />
                      Source Code
                      <ArrowUpRight className="h-3 w-3 ml-1 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                    </Button>
                    {project.demo && (
                      <Button
                        variant="hero"
                        size="sm"
                        className="flex-1"
                        onClick={() =>
                          window.open(project.demo, "_blank")
                        }
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          <a
            href="https://github.com/MALLIKARJUNAREDDYgali?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              size="lg"
              className="border-border/50 hover:border-primary/30 hover:bg-primary/5 group"
            >
              <Github className="h-5 w-5 mr-2" />
              View All Projects on GitHub
              <ArrowUpRight className="h-4 w-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;