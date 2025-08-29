import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Calendar, Code2 } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "MERN CRUD Web Application",
      period: "September 2024",
      description: "Designed intuitive UI components in React, implemented CRUD routes in Express, and leveraged MongoDB with Mongoose for efficient data modeling—demonstrating end-to-end development and database interaction.",
      technologies: ["React.js", "Express.js", "MongoDB", "Mongoose", "Node.js"],
      highlights: ["Full-Stack Development", "Database Design", "RESTful APIs", "CRUD Operations"],
      type: "Full-Stack Web App"
    },
    {
      title: "Interactive To-Do Web Application",
      period: "February 2025",
      description: "Built a responsive To-Do application with JavaScript that allows users to add, edit, delete, and track tasks in real-time, focusing on user experience and local storage implementation.",
      technologies: ["JavaScript", "HTML5", "CSS3", "Local Storage"],
      highlights: ["DOM Manipulation", "Event Handling", "Local Storage", "Responsive Design"],
      type: "Frontend Application"
    },
    {
      title: "Dynamic Digital Clock",
      period: "February 2025",
      description: "Developed a dynamic digital clock using JavaScript that displays the current time, updates every second, and adapts to user's locale, showcasing fundamental JavaScript concepts.",
      technologies: ["JavaScript", "HTML5", "CSS3", "Date API"],
      highlights: ["Real-time Updates", "Locale Adaptation", "Clean UI", "Time Management"],
      type: "JavaScript Application"
    }
  ];

  return (
    <section id="projects" className="py-20 section-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A showcase of my development journey, featuring projects that demonstrate my skills in 
              <span className="text-primary font-semibold"> full-stack development</span> and 
              <span className="text-primary font-semibold"> modern web technologies</span>
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="p-6 card-gradient shadow-card border-0 hover:shadow-elegant transition-smooth group h-full flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center text-primary group-hover:text-primary-glow transition-smooth">
                    <Code2 className="h-5 w-5 mr-2" />
                    <span className="text-sm font-medium">{project.type}</span>
                  </div>
                  <div className="flex items-center text-muted-foreground text-sm">
                    <Calendar className="h-4 w-4 mr-1" />
                    {project.period}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-smooth">
                  {project.title}
                </h3>

                <p className="text-muted-foreground mb-4 leading-relaxed flex-grow">
                  {project.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-primary">Key Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.highlights.map((highlight) => (
                      <span 
                        key={highlight}
                        className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full border border-border"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold mb-2 text-primary">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Button 
                        key={tech}
                        variant="skill" 
                        size="sm"
                        className="text-xs pointer-events-none"
                      >
                        {tech}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 mt-auto">
                  
                    <a href="https://github.com/ramkircodecraft" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" className="flex-1">
                    <Github className="h-4 w-4 mr-2" />
                    Code
                    
                  </Button>
                  </a>
                  <Button variant="default" size="sm" className="flex-1">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-6">
              Want to see more of my work or collaborate on a project?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" asChild>
                <a href="https://github.com/ramkircodecraft" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5 mr-2" />
                  View GitHub Profile
                </a>
              </Button>
              <Button variant="outline" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;