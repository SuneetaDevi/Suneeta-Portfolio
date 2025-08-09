import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const technicalSkills = [
    { name: "JavaScript", level: 90 },
    { name: "React", level: 85 },
    { name: "Vue.js", level: 80 },
    { name: "TypeScript", level: 75 },
    { name: "Python", level: 70 },
    { name: "MongoDB", level: 75 },
    { name: "Oracle", level: 70 },
    { name: "AWS", level: 65 }
  ];

  const categories = [
    {
      title: "Frontend",
      skills: ["React", "Vue.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "SASS", "Responsive Design"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Quarkus", "Laravel", "RESTful APIs", "Python", "GraphQL", "Microservices", "Auth Systems"]
    },
    {
      title: "Database",
      skills: ["MongoDB", "PostgreSQL", "MySQL", "Query Optimization"]
    },
    {
      title: "DevOps & Tools",
      skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Git", "Jenkins", "Linux", "Nginx", "Trello", "Jira"]
    },
    {
      title: "Languages",
      skills: ["JavaScript", "TypeScript", "Python", "Java", "C++", "SQL", "Bash"]
    },
    {
      title: "Soft Skills",
      skills: ["Problem Solving", "Team Leadership", "Code Review", "Agile/Scrum", "Communication", "Mentoring"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Skills & <span className="text-primary">Expertise</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and areas of expertise developed over 3 years of experience.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Technical Proficiency */}
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-foreground">
                  Technical Proficiency
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {technicalSkills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-foreground">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
          
          {/* Skills Categories */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categories.map((category, index) => (
                <Card key={index} className="hover:shadow-elegant transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-primary">
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <Badge 
                          key={skillIndex} 
                          variant="secondary" 
                          className="hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
        
        {/* Certifications & Achievements */}
        <Card className="hover:shadow-elegant transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-foreground">
              Certifications & Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg bg-accent/50">
                <h4 className="font-semibold text-foreground mb-2">Web Development Certified</h4>
                <p className="text-sm text-muted-foreground">BestOwer Academy</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-accent/50">
                <h4 className="font-semibold text-foreground mb-2">React Specialist</h4>
                <p className="text-sm text-muted-foreground">HackerRank</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-accent/50">
                <h4 className="font-semibold text-foreground mb-2">Team Leadership</h4>
                <p className="text-sm text-muted-foreground">Coursera</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-accent/50">
                <h4 className="font-semibold text-foreground mb-2">Oracle Certified</h4>
                <p className="text-sm text-muted-foreground">HackerRank</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Skills;