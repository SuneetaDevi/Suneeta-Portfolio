import { ExternalLink, Github, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Projects = () => {
  const projects = [
    {
      title: "Augmented Reality Based Fashion Simulation",
      description: "A groundbreaking desktop application has been developed,merging C# andDjango, showcasing expertise in AR and software development. The application's standout capability lies in its advanced integration of a 3Dcamera, facilitating real-time virtual fashion try-ons. This allows users to browse an extensive fashion collection, with the app overlaying these items onto theirlive images or videos. This innovative approach transforms online shopping, boosting user engagement and eliminating the need for physicaltry-ons. The app, known forits user-friendliness and robust backend, exemplifies top-notch software development skills, and it paves the way forthe future of online fashion retail, with potential forfurther growth and improvements.",
      image: "https://smarttek.solutions/wp-content/uploads/ar-in-fashion.jpg",
      technologies: ["C#", "Django", "SQL", "Nuitrack", "Tailwind CSS", "CSS3"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      date: "2022"
    },
    {
      title: "PowerSchool SIS File Upload & S3 Integration Plugin",
      description: "Developed a custom plugin for PowerSchool SIS that enables users to upload files (e.g., logos or documents) through an intuitive frontend interface. The uploaded files are securely stored in AWS S3 via a FastAPI-based backend, integrated with an AWS Lambda function for serverless processing. Each file is managed and displayed contextually based on the server it originated from, ensuring data segregation and user-specific access. The frontend seamlessly integrates with PowerSchool using AJAX to provide real-time feedback and file visibility.",
      image: "https://miro.medium.com/v2/resize:fit:893/1*f982iURZQRN79qhmW0kF1Q.jpeg",
      technologies: [ "jQuery (AJAX)", "Python", "AWS Lambda", "AWS S3", "RESTful APIs", "JSON"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      date: "2024"
    },
    {
      title: "Digital Hall Pass Management for PowerSchool SIS",
      description: "Developed a custom PowerSchool SIS plugin to digitize and streamline hall pass management, enabling administrators to create destinations and configure hallway groups for controlled student movement. The system enforces restrictions so teachers can issue passes only within assigned hallway groups and ensures that pass issuance does not exceed the configurable limit for each destination. Students can request passes directly from their portal, which are then sent to teachers for approval. A live pass monitoring dashboard provides administrators with real-time visibility into active, inactive, and overdue passes, enhancing security and operational efficiency. The solution was built using PowerSchool Custom Plugin, AWS Lambda, AJAX, jQuery, React, FastAPI, and SQL, integrating serverless processing, dynamic front-end interactions, and secure backend APIs for seamless performance.",
      image: "https://raptortech.com/wp-content/uploads/2025/03/SmartPass-Header-img.gif",
      technologies: ["PowerSchool Custom Plugin", "AWS Lambda", "AJAX", "jQuery", "React", "FastAPI", "SQL"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      date: "2025"
    },
    {
      title: "Parkinson's Disease Detection",
      description: "This project leverages both Machine Learning and Deep Learning algorithms to detect Parkinson’s disease using MRI brain images. The dataset comprises two groups: MRI scans from healthy individuals and scans from Parkinson’s patients, enabling a balanced and reliable training process. The workflow involves data preprocessing (noise removal, normalization, and image resizing), feature extraction (texture analysis, statistical features, and pixel intensity patterns), and the application of multiple classification models including Support Vector Machines, Random Forest, and Convolutional Neural Networks (CNNs). The Deep Learning approach, built using CNN architectures, automatically learns spatial features from MRI scans, while the Machine Learning approach relies on manually engineered features to identify biomarkers indicative of Parkinson’s. A comparative performance analysis evaluates metrics such as accuracy, precision, recall, F1-score, and AUC-ROC to determine the most effective approach for early-stage detection.",
      image: "https://www.itnonline.com/sites/default/files/Credit%20Mezer%20Lab_MRI%20images%20for%20detection%20of%20microstructural%20changes%20in%20early-stage%20PD%20patients.%20In%20yellow%20are%20areas%20where%20PD%20patients%20show%20tissue%20damage%2C%20compared%20to%20healthy%20controls..png",
      technologies: ["Python", "Deep Learning", "Machine Learning"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      date: "2022"
    },
    {
      title: "Ecommerce Website",
      description: "Developed a full-stack website using HTML, CSS, JavaScript, and Laravel, incorporating SQL forthe database.Designed a user- centric platformserving both individuals and vendors, providing a dynamic, seamless, and intuitive experience.",
      image: "https://images04.nicepage.com/feature/612016/ecommerce-websites.jpg",
      technologies: ["Angular", "PHP", "SQL", "Laravel", "MySQL"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      date: "2022"
    },
    {
      title: "Web Based Chat Application",
      description: "Created Web Application Using HTML, CSS, JS and PHP with framework - Laravel. Different People can use this application and can have chat with each other and see their friends and relatives status.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_7Q89DvGa44QwOn56zcVRDj0XhAluYyrr1Q&s",
      technologies: ["HTML", "CSS3", "PHP", "SQL", "Bootstrap4"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      date: "2021"
    },
    {
      title: "Cash Over Counter (EZRemit)",
      description: "The 'Remittance of Bank' project, focused on Outward Remittance for fund transfers, utilizes cutting-edge technologies for a robust solution. The frontend is developed with VUE JS, SQL Management handles database operations, and API calls are facilitated through State Machines for efficient communication. Notably, API creation is implemented using the Quarkus framework, ensuring a comprehensive and seamlessly integrated system for smooth outward remittance transactions in the banking domain.",
      image: "https://c8.alamy.com/comp/A7JKD4/placing-a-bet-a-man-handing-over-10-cash-to-a-bookmaker-A7JKD4.jpg",
      technologies: ["React", "Vue.Js", "Quarkus", "DB2admin"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      date: "2023"
    },
    {
      title: "ESM _ Customers",
      description: "It is a Banking Service, seamlessly connected with a third-party bank through the Quarkus Java framework. This integration establishes an External State Machine, empowering our banking staff to effortlessly retrieve customer details using their unique identity numbers. The system performs a thorough analysis, identifying the precise number of accounts linked to a customer within our banking records. This project enhances our operational efficiency, enabling our team to deliver swift and accurate customer service.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo0lBmrjIeiBbMpbYqbCeORqmXZ7KdRPdShA&s",
      technologies: ["React", "Vue.Js", "Quarkus", "DB2admin"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      date: "2024"
    },
    {
      title: "Post Dated Lodgement",
      description: "It is banking project revolves around scheduled payments, specifically designed to be processed on predefined future dates. Developed with VUE JS for the frontend, SQL Management for database operations, and powered by Quarkus for API creation and API calls through state machines, the project ensures efficient handling of future-dated payments within the banking system.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0Xk4m0wSZ6PdwhOmFKe70A2V_w7G-FzUEmfr93CtU6Qzw8qsgK1AZzSJbbiarHzuaZTc&usqp=CAU",
      technologies: ["React", "Vue.Js", "Quarkus", "DB2admin"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      date: "2024"
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="py-20 bg-accent/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and projects that demonstrate my skills and expertise in software development.
          </p>
        </div>
        
        {/* Featured Projects */}
        <div className="mb-16">
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <Card key={index} className="group hover:shadow-elegant transition-all duration-300 transform hover:scale-[1.02] overflow-hidden">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-semibold text-foreground">
                      {project.title}
                    </CardTitle>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <Calendar className="w-4 h-4" />
                      {project.date}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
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

export default Projects;
