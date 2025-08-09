import { Code, Coffee, Lightbulb, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code following best practices."
    },
    {
      icon: Lightbulb,
      title: "Problem Solver",
      description: "Analyzing complex problems and creating innovative solutions."
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Collaborating effectively with cross-functional teams to deliver quality products."
    },
    {
      icon: Coffee,
      title: "Continuous Learner",
      description: "Always staying updated with the latest technologies and industry trends."
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            About <span className="text-primary">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get to know more about my journey, skills, and what drives my passion for software engineering.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">My Journey</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                With 3 years of hands-on experience in software engineering, I've had the opportunity to work on 
                diverse projects ranging from web applications to system architecture. My journey began with a 
                curiosity about how technology can solve real-world problems.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I specialize in full-stack development, with expertise in modern frameworks and technologies. 
                I'm passionate about writing clean, efficient code and creating user experiences that are both 
                functional and delightful.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I'm not coding, you can find me exploring new technologies, contributing to open-source 
                projects, or mentoring aspiring developers in my community.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-gradient-card p-4 rounded-lg border border-border/50">
                <h4 className="font-semibold text-foreground mb-2">Experience</h4>
                <p className="text-primary font-medium">3+ Years</p>
              </div>
              <div className="bg-gradient-card p-4 rounded-lg border border-border/50">
                <h4 className="font-semibold text-foreground mb-2">Projects</h4>
                <p className="text-primary font-medium">15+ Completed</p>
              </div>
              <div className="bg-gradient-card p-4 rounded-lg border border-border/50">
                <h4 className="font-semibold text-foreground mb-2">Focus</h4>
                <p className="text-primary font-medium">Full-Stack</p>
              </div>
              <div className="bg-gradient-card p-4 rounded-lg border border-border/50">
                <h4 className="font-semibold text-foreground mb-2">Location</h4>
                <p className="text-primary font-medium">Pakistan</p>
              </div>
            </div>
          </div>
          
          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
            {highlights.map((highlight, index) => (
              <Card 
                key={index} 
                className="hover:shadow-elegant transition-all duration-300 transform hover:scale-105 border-border/50 bg-gradient-card hover:border-primary/30"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4 shadow-glow">
                    <highlight.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{highlight.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {highlight.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;