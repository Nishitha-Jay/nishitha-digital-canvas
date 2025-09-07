import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Clock, Sparkles } from 'lucide-react';
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const Projects = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section 
      className={`py-20 px-4 relative overflow-hidden transition-all duration-1000 ease-out ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-12'
      }`} 
      id="projects"
      ref={ref}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-[60]">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Real Work.</span>{" "}
            <span className="gradient-text-accent">Real Results.</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcasing practical applications of technology and problem-solving skills
          </p>
        </div>

        {/* Coming Soon Card */}
        <div className="flex justify-center">
          <Card className="glass-card max-w-2xl w-full p-8 text-center relative overflow-hidden group hover:scale-[1.02] transition-all duration-500">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Floating Icons */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-4 right-4 text-primary/20 animate-bounce">
                <Sparkles className="h-6 w-6" />
              </div>
              <div className="absolute bottom-4 left-4 text-secondary/20 animate-pulse">
                <Github className="h-8 w-8" />
              </div>
              <div className="absolute top-1/2 left-4 text-accent/20 animate-ping">
                <ExternalLink className="h-4 w-4" />
              </div>
            </div>

            <CardContent className="relative z-[70] p-0 pointer-events-auto">
              {/* Icon */}
              <div className="mb-6">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Clock className="h-8 w-8 text-white animate-spin" style={{animationDuration: '8s'}} />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl md:text-3xl font-bold mb-4 gradient-text">
                Exciting Projects Coming Soon
              </h3>
              
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                I'm currently working on innovative projects that showcase modern web development, 
                digital transformation solutions, and creative problem-solving approaches.
              </p>

              {/* Feature Preview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="glass-card p-4">
                  <h4 className="font-semibold mb-2 text-primary">Full-Stack Applications</h4>
                  <p className="text-sm text-muted-foreground">
                    Modern web apps with React, Node.js, and database integration
                  </p>
                </div>
                
                <div className="glass-card p-4">
                  <h4 className="font-semibold mb-2 text-secondary">Digital Solutions</h4>
                  <p className="text-sm text-muted-foreground">
                    Business automation tools and workflow optimization systems
                  </p>
                </div>
              </div>

              {/* Tech Stack Preview */}
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {["React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS", "Firebase"].map((tech, index) => (
                  <Badge 
                    key={index}
                    variant="secondary" 
                    className="glass-card border-glass-border/30 hover:scale-105 transition-transform duration-200"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="outline" 
                  className="btn-glass"
                  onClick={() => window.open('https://github.com', '_blank')}
                >
                  <Github className="mr-2 h-4 w-4" />
                  Follow Progress on GitHub
                </Button>
                
                <Button 
                  className="btn-gradient"
                  onClick={() => {
                    const element = document.getElementById('contact');
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Let's Build Together
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Timeline Preview */}
        <div className="mt-16 text-center">
          <div className="glass-card inline-block px-6 py-3 rounded-full">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span>New projects launching in 2024</span>
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse animation-delay-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;