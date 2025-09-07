import { Button } from "@/components/ui/button";
import { ShinyButton } from "@/components/ui/shiny-button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MessageCircle, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const Contact = () => {
  const { ref, isVisible } = useScrollReveal();
  
  const handleContactClick = () => {
    window.location.href = 'mailto:nishitha.jayawardana@example.com?subject=Let\'s%20Connect&body=Hi%20Nishitha,%0A%0AI\'d%20love%20to%20discuss...';
  };

  const handleScheduleClick = () => {
    // In a real implementation, this would open a calendar booking system
    window.open('https://calendly.com', '_blank');
  };

  return (
    <section 
      className={`py-20 px-4 relative overflow-hidden transition-all duration-1000 ease-out ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-12'
      }`} 
      id="contact"
      ref={ref}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full blur-3xl animate-pulse animation-delay-1000" />
        
        {/* Floating Elements */}
        <div className="absolute top-20 right-20 text-primary/20 animate-bounce">
          <Sparkles className="h-8 w-8" />
        </div>
        <div className="absolute bottom-20 left-20 text-secondary/20 animate-float">
          <MessageCircle className="h-12 w-12" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        {/* Main Header */}
        <div className="mb-16 animate-fade-up">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            <span className="gradient-text">Ready to Build</span>
            <br />
            <span className="gradient-text-accent">What's Next?</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Let's connect and bring digital ideas to life. I'm just one click away.
          </p>
        </div>

        {/* Contact Options */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Email Contact */}
          <Card className="glass-card p-8 hover:scale-[1.05] hover:rotate-1 transition-all duration-500 group cursor-pointer relative overflow-hidden hover:shadow-2xl hover:shadow-primary/20">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary-glow/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <CardContent className="p-0 relative z-10">
              <div className="mb-6">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Mail className="h-8 w-8 text-white" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 gradient-text">Send an Email</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Drop me a line about projects, collaborations, or just to say hello. 
                I'll get back to you within 24 hours.
              </p>
              
              <ShinyButton 
                className="primary-variant"
                onClick={handleContactClick}
              >
                <Mail className="mr-2 h-5 w-5" />
                Contact Me
                <ArrowRight className="ml-2 h-5 w-5" />
              </ShinyButton>
            </CardContent>
          </Card>

          {/* Schedule Meeting */}
          <Card className="glass-card p-8 hover:scale-[1.05] hover:rotate-[-1deg] transition-all duration-500 group cursor-pointer relative overflow-hidden hover:shadow-2xl hover:shadow-secondary/20">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-secondary-glow/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <CardContent className="p-0 relative z-10">
              <div className="mb-6">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-secondary to-secondary-glow rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Calendar className="h-8 w-8 text-white" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 gradient-text-accent">Schedule a Call</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Let's have a conversation about your project needs, goals, 
                and how we can work together effectively.
              </p>
              
              <ShinyButton 
                className="secondary-variant"
                onClick={handleScheduleClick}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Book a Meeting
                <ArrowRight className="ml-2 h-5 w-5" />
              </ShinyButton>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold gradient-text mb-2">24h</div>
            <div className="text-sm text-muted-foreground">Response Time</div>
          </div>
          
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold gradient-text-accent mb-2">100%</div>
            <div className="text-sm text-muted-foreground">Commitment</div>
          </div>
          
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold gradient-text mb-2">∞</div>
            <div className="text-sm text-muted-foreground">Possibilities</div>
          </div>
        </div>

        {/* Footer Message */}
        <div className="glass-card p-8 max-w-2xl mx-auto">
          <p className="text-lg text-muted-foreground mb-4">
            Currently seeking internship opportunities and exciting projects in
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Web Development", "Digital Transformation", "UI/UX Design", "Tech Innovation"].map((area, index) => (
              <span 
                key={index}
                className="px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full text-sm font-medium border border-glass-border/30"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;