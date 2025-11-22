import { useState } from 'react';
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import StackFeatureSection from "@/components/ui/stack-feature-section";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { 
  Users, 
  Lightbulb, 
  Target,
  Github,
  Figma,
  Zap,
  Database
} from 'lucide-react';

const Skills = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const { ref, isVisible } = useScrollReveal();

  const skillCategories = [
    {
      title: "Professional Strengths",
      icon: Users,
      skills: ["Problem Solving", "Agile Mindset", "Client Collaboration", "Project Management"],
      color: "from-accent to-accent-glow",
      level: 88
    }
  ];

  const additionalSkills = [
    { name: "Digital Marketing", icon: Target, level: 75 },
    { name: "UI/UX Design", icon: Figma, level: 80 },
    { name: "Database Design", icon: Database, level: 70 },
    { name: "Innovation", icon: Lightbulb, level: 95 },
    { name: "Version Control", icon: Github, level: 85 },
    { name: "Performance", icon: Zap, level: 78 }
  ];

  return (
    <section 
      className={`py-20 px-4 relative overflow-hidden transition-all duration-1000 ease-out ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-12'
      }`} 
      id="skills"
      ref={ref}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Stack Feature Section with Half Circle */}
        <div className="mb-16 animate-fade-up">
          <StackFeatureSection
            title="What I Bring to the Table"
            description="A versatile skill set focused on modern web development and digital innovation"
          />
        </div>

        {/* Professional Strengths */}
        <div className="grid md:grid-cols-1 gap-8 mb-16 max-w-md mx-auto">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card
                key={index}
                className={`glass-card p-6 hover:scale-105 hover:rotate-1 transition-all duration-500 cursor-pointer relative overflow-hidden hover:shadow-2xl hover:shadow-primary/30 hover:border-primary/40 ${
                  hoveredCard === index ? 'glow-primary scale-105 rotate-1' : ''
                }`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Card Glow Effect */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} transition-opacity duration-500 pointer-events-none ${
                    hoveredCard === index ? 'opacity-20' : 'opacity-0'
                  }`} 
                />
                
                <CardContent className="p-0 relative z-10">
                  <div className="flex items-center mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} mr-4`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold">{category.title}</h3>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Proficiency</span>
                      <span className="text-sm font-medium">{category.level}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full bg-gradient-to-r ${category.color} transition-all duration-1000 ease-out`}
                        style={{ 
                          width: hoveredCard === index ? `${category.level}%` : '0%' 
                        }}
                      />
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex} 
                        variant="secondary" 
                        className="text-sm py-1 px-3 glass-card border-glass-border/30"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-30">
          {additionalSkills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <Card
                key={index}
                className="glass-card p-4 text-center hover:scale-110 hover:rotate-1 transition-all duration-300 group cursor-pointer hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/30 relative z-10"
              >
                <CardContent className="p-0">
                  <div className="mb-3">
                    <IconComponent className="h-8 w-8 mx-auto text-primary group-hover:text-primary-glow transition-colors duration-300" />
                  </div>
                  <h4 className="font-medium text-sm mb-2">{skill.name}</h4>
                  <div className="w-full bg-muted rounded-full h-1">
                    <div 
                      className="h-1 rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000 ease-out group-hover:from-primary-glow group-hover:to-secondary-glow"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 block">{skill.level}%</span>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;