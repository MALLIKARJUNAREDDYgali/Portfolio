import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Github, Linkedin, Send, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const ContactSection = () => {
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

    const element = document.getElementById("contact");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "malli9440514@gmail.com",
      href: "mailto:malli9440514@gmail.com",
    },
    {
      icon: MapPin,
      title: "Location",
      content: "Bangalore, India",
      href: "#",
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      name: "GitHub",
      href: "https://github.com/MALLIKARJUNAREDDYgali?tab=repositories",
      username: "@MALLIKARJUNAREDDYgali",
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      href: "https://linkedin.com/in/gali-mallikarjuna-reddy-ab7225349",
      username: "Mallikarjuna Reddy",
    },
    {
      icon: Mail,
      name: "Email",
      href: "mailto:malli9440514@gmail.com",
      username: "malli9440514@gmail.com",
    },
  ];

  const [webhookUrl] = useState<string>(
    localStorage.getItem("zapier_webhook_url") || ""
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      subject: data.get("subject"),
      message: data.get("message"),
      timestamp: new Date().toISOString(),
      triggered_from: window.location.origin,
    };

    if (webhookUrl) {
      try {
        setIsLoading(true);
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          mode: "no-cors",
          body: JSON.stringify(payload),
        });

        toast({
          title: "Message sent! ✉️",
          description: "Thank you for reaching out. I'll get back to you soon!",
        });
        form.reset();
      } catch (error) {
        console.error("Error sending message:", error);
        toast({
          title: "Error",
          description: "Failed to send. Please try emailing me directly.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    } else {
      // Fallback: open mailto with form data
      const subject = encodeURIComponent(
        (data.get("subject") as string) || "Project Inquiry"
      );
      const body = encodeURIComponent(
        `Hi Mallikarjuna,\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
      );
      window.open(
        `mailto:malli9440514@gmail.com?subject=${subject}&body=${body}`,
        "_blank"
      );
      toast({
        title: "Opening email client ✉️",
        description: "Your default email client will open with the message.",
      });
    }
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 font-heading">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <div className="section-divider mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? Let's work together to build something amazing.
            I'm always excited to take on new challenges.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Information */}
          <motion.div
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div>
              <h3 className="text-2xl font-bold mb-4 font-heading">
                Get in Touch
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Whether you need a full-stack application, an AI-powered tool, or
                a modern website — I'd love to hear about your project and discuss
                how I can help bring it to life.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-4">
              {contactInfo.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={index}
                    href={item.href}
                    className="flex items-center gap-4 p-4 rounded-2xl glass-card border border-white/50 hover:border-primary/20 hover:shadow-soft transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground text-sm">
                        {item.title}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {item.content}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wider">
                Find me on
              </h4>
              <div className="space-y-3">
                {socialLinks.map((link, index) => {
                  const IconComponent = link.icon;
                  return (
                    <a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl glass-card border border-white/50 hover:border-primary/20 hover:shadow-soft transition-all duration-300 group"
                    >
                      <div className="flex items-center gap-3">
                        <IconComponent className="h-5 w-5 text-foreground/60 group-hover:text-primary transition-colors" />
                        <div>
                          <div className="text-sm font-medium text-foreground">
                            {link.name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {link.username}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary opacity-0 group-hover:opacity-100 transition-all" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Card className="glass-card border border-white/50 shadow-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl font-heading">
                  Send a Message
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Fill out the form below and I'll get back to you as soon as
                  possible.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium">
                        Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your name"
                        required
                        className="bg-white/50 border-border/30 focus:border-primary/50 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">
                        Email
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        required
                        className="bg-white/50 border-border/30 focus:border-primary/50 rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-sm font-medium">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="What's your project about?"
                      className="bg-white/50 border-border/30 focus:border-primary/50 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell me about your project, requirements, timeline, and budget..."
                      rows={5}
                      className="bg-white/50 border-border/30 focus:border-primary/50 resize-none rounded-xl"
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full text-base py-6 group"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;