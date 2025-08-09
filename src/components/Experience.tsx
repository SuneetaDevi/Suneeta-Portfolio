import { Calendar, MapPin, Building } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Experience = () => {
  const experiences = [
    {
      title: "Senior Software Engineer",
      company: "Pure Data Consulting Inc.",
      location: "Karachi, Pakistan",
      duration: "Mar 2024 - Present",
      type: "Full-time",
      description: [
        "Customize and enhance plugins to align with client-specific requirements, improving functionality, usability, and overall user satisfaction",
        "Design and implement new features to plugins,ensuring seamless integration with existing systems and enhancing the userexperience",
        "Mentored junior developers and conducted code reviews",
        "Develop and maintain frontend solutions using jQuery, AJAX, and React.js,ensuring responsive and interactive designs.",
        "Identify,troubleshoot, and resolve bugs in plugins to maintain a high standard of quality and functionality",
        "Conductthorough testing to ensure plugins are bug-free and meet clientexpectations forreliability and performance."
      ],
      technologies: ["React", "Node.js", "Oracle", "AWS", "Python", "JavaScript"]
    },
    {
      title: "Software Design Engineer",
      company: "Teresol, Pvt Ltd.",
      location: "Karachi, Pakistan",
      duration: "Nov 2022 - Mar 2024",
      type: "Full-time",
      description: [
        "Oversawboth front-end development using Vue.js andNode.js and back-end development with Java Microservices andQuarkus. Led the creation of API-driven statemachines andworked closely with projectmanagers and testing teams to optimize processes,troubleshoot issues, and enhance teamperformance and communication",
        "Optimized database queries improving application performance by 40%",
        "Participated in agile development processes and sprint planning",
        "Engaged in the development of a comprehensive banking software solution, addressing various banking-related security and privacy aspects.UtilizingQuarkus,the projectinvolves extensive API integration for seamless functionality.",
        "Actively involved inwriting logs withinmy code, facilitating problemanalysis in our Production Environment using Kubernetes and ELK"
      ],
      technologies: ["JavaScript", "React", "Vue.js", "PostgreSQL", "Git", "Quarkus"]
    },
    {
      title: "Software Developer",
      company: "CUBESTATISTICA",
      location: "Toronto, Cananda",
      duration: "Jun 2022 - Dec 2022",
      type: "Part-time (Remote)",
      description: [
        "Designed and developed a business website's front-end usingHTML5, CSS3,Bootstrap4, React JS, andNode JS for enhanced functionality. Managed the website repository,reviewing andmerging pullrequests for newfeatures, while focusing on usability, performance, and aesthetics",
        "Fixed bugs and performed maintenance on existing codebase",
        "Learned software development best practices and industry standards",
        "Designed and developed a business website's front-end usingHTML5, CSS3, Bootstrap4, React JS, andNode JS for enhanced functionality. Managed the website repository,reviewing and merging pullrequests for new features, while focusing on usability, performance, and aesthetics. Additionally, has experience withWix.com for website development, utilizing its platform to create professional and visually appealing websites. "
      ],
      technologies: ["HTML", "CSS3", "JavaScript", "PHP", "MySQL", "Bootstrap"]
    },
    {
      title: "Web Developer",
      company: "William Consulting",
      location: "Abu Dhabi, UAE",
      duration: "Dec 2021 - May 2022",
      type: "Part-time (Remote)",
      description: [
        "Efficiently resolved bugs in both frontend and backend, ensuring the website functioned flawlessly",
        "Developed a responsive frontend fromprovided PSDdesigns,meeting requirements and enhancingUX/UI for an appealing user experience.",
        "Custom-built awebsite to exact specifications, utilizing PHP and Laravel, while leveraging specific tools and technologies."      ],
      technologies: ["HTML", "CSS3", "JavaScript", "PHP", "MySQL", "Bootstrap"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-accent/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Work <span className="text-primary">Experience</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My professional journey as a software engineer, showcasing growth and expertise across different roles.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="hover:shadow-elegant transition-all duration-300 border-border/50">
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl font-semibold text-foreground mb-2">
                        {exp.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-primary font-medium mb-2">
                        <Building className="w-4 h-4" />
                        {exp.company}
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-muted-foreground text-sm">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {exp.duration}
                        </div>
                        <span className="hidden sm:block">•</span>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </div>
                        <span className="hidden sm:block">•</span>
                        <Badge variant="secondary">{exp.type}</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {exp.description.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex items-start gap-2 text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  
                  <div>
                    <p className="text-sm font-medium text-foreground mb-3">Technologies Used:</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;