import { Heart, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const quickLinks = [
    { name: "About", id: "about" },
    { name: "Experience", id: "experience" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" }
  ];

  const socialLinks = [
    { icon: Github, href: "https://github.com/SuneetaDevi", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/suneeta-devi-031a4119a/", label: "LinkedIn" },
    { icon: Mail, href: "mailto:suneetadevi779@gmail.com", label: "Email" }
  ];

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">Suneeta Devi</h3>
            <p className="text-background/80 leading-relaxed mb-4">
              Software Engineer passionate about creating innovative solutions and 
              building scalable applications that make a difference.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-background/10 hover:bg-primary rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-background/80 hover:text-primary transition-colors hover:underline"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
            <div className="space-y-2 text-background/80">
              <p>📧 suneetadevi779@gmail.com</p>
              <p>📱 +92 310 3434862</p>
              <p>📍 Karachi, Pakistan</p>
            </div>
            <Button 
              className="mt-4 bg-primary hover:bg-primary-glow transition-colors"
              onClick={() => scrollToSection('contact')}
            >
              Let's Connect
            </Button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-background/60 text-sm mb-4 md:mb-0">
            © 2024 Suneeta Devi. All rights reserved.
          </p>
         
        </div>
      </div>
    </footer>
  );
};

export default Footer;