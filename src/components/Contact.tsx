import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "suneetadevi779@gmail.com",
      href: "mailto:suneetadevi779@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+92 3103434862",
      href: "tel:+923103434862"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Karachi, Pakistan",
      href: "#"
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/SuneetaDevi",
      color: "hover:text-gray-900"
    },
    {
      icon: Linkedin,
      label: "LinkedIn", 
      href: "https://www.linkedin.com/in/suneeta-devi-031a4119a/",
      color: "hover:text-blue-600"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted");
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-left mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl ">
            Let's discuss opportunities, collaborations, or just have a conversation about technology and innovation.
          </p>
        </div>
        
       <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
  {/* Contact Info Section (Same as before) */}
{/* Contact Information */}
<div className="space-y-12 lg:col-span-3">
  <div>
    <h3 className="text-2xl font-semibold text-foreground mb-6">Let's Connect</h3>
    <p className="text-muted-foreground mb-8 leading-relaxed">
      I'm always open to discussing new opportunities, interesting projects, 
      or potential collaborations. Feel free to reach out!
    </p>

    {/* Horizontal Contact Details under Let's Connect */}
    <div className="flex flex-col sm:flex-row gap-8">
      {contactInfo.map((info, index) => (
        <div key={index} className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
            <info.icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{info.label}</p>
            <a 
              href={info.href} 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              {info.value}
            </a>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* Optional: Social Links below contact info */}
  <div>
    <h4 className="font-semibold text-foreground mb-4">Follow Me</h4>
    <div className="flex gap-4">
      {socialLinks.map((social, index) => (
        <a
          key={index}
          href={social.href}
          className={`w-10 h-10 bg-accent rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 ${social.color}`}
          aria-label={social.label}
        >
          <social.icon className="w-5 h-5" />
        </a>
      ))}
    </div>
  </div>
</div>

</div>

      </div>
    </section>
  );
};

export default Contact;