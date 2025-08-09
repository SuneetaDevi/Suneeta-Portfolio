import { ChevronDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/suneeta image.jpg";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(263_70%_50%_/_0.1),transparent_50%)]" />
      <div className="absolute top-10 md:top-20 left-4 md:left-20 w-48 h-48 md:w-72 md:h-72 bg-primary/20 rounded-full blur-3xl animate-glow-pulse" />
      <div className="absolute bottom-10 md:bottom-20 right-4 md:right-20 w-64 h-64 md:w-96 md:h-96 bg-primary-glow/20 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10 py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left animate-fade-in order-2 lg:order-1">
            <div className="mb-6">
              <p className="text-primary font-medium mb-2 tracking-wide text-sm sm:text-base">Hello, I'm</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-4 leading-tight">
                Suneeta <span className="text-primary">Devi</span>
              </h1>
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-muted-foreground font-light mb-6">
                Software Engineer
              </h2>
            </div>
            
            <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Passionate software engineer with 3 years of experience building scalable applications 
              and solving complex problems. I love creating efficient, user-friendly solutions that make a difference.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-gradient-primary hover:shadow-glow transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
                onClick={() => scrollToSection('projects')}
              >
                View My Work
              </Button>
              <a  
                href="https://drive.google.com/uc?export=download&id=1sfajaTEOJ0ysqrKjb6A7G76KlZ_TPwyd" 
                download 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button 
                  variant="outline" 
                  size="lg"
                  className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 w-full sm:w-auto border-primary/30 hover:border-primary"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Resume
                </Button>
              </a>

            </div>
            
            {/* Social Links */}
            <div className="flex justify-center lg:justify-start gap-4">
            <a href="https://github.com/SuneetaDevi" target="_blank" rel="noopener noreferrer">
              <Button 
                variant="outline" 
                size="icon" 
                className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 border-primary/30 hover:border-primary hover:scale-110"
              >
                <Github className="w-5 h-5" />
              </Button>
            </a>

            <a href="https://www.linkedin.com/in/suneeta-devi-031a4119a/" target="_blank" rel="noopener noreferrer">
              <Button 
                variant="outline" 
                size="icon" 
                className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 border-primary/30 hover:border-primary hover:scale-110"
              >
                <Linkedin className="w-5 h-5" />
              </Button>
            </a>

            <a href="mailto:suneetadevi779@gmail.com">
              <Button 
                variant="outline" 
                size="icon" 
                className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 border-primary/30 hover:border-primary hover:scale-110"
              >
                <Mail className="w-5 h-5" />
              </Button>
            </a>
          </div>

          </div>
          
          {/* Profile Image */}
          <div className="flex-shrink-0 animate-slide-up order-1 lg:order-2" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-elegant border-4 border-primary/20 animate-float">
                <img 
                  src={profilePhoto} 
                  alt="Suneeta Devi" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-spin" style={{ animationDuration: '20s' }} />
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-20 blur-xl animate-glow-pulse" />
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden sm:block">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => scrollToSection('about')}
            className="rounded-full hover:bg-primary/10 border border-primary/30"
          >
            <ChevronDown className="w-6 h-6 text-primary" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;