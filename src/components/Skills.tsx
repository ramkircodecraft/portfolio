import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, Palette, Database, Wrench } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="h-6 w-6" />,
      skills: ["JavaScript", "Java", "C"],
      primary: ["JavaScript"]
    },
    {
      title: "Frontend Technologies",
      icon: <Palette className="h-6 w-6" />,
      skills: ["React.js", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
      primary: ["React.js", "HTML5", "CSS3"]
    },
    {
      title: "Backend & Database",
      icon: <Database className="h-6 w-6" />,
      skills: ["MongoDB", "Express.js", "Node.js", "MERN Stack"],
      primary: ["MERN Stack", "MongoDB"]
    },
    {
      title: "Tools & Platforms",
      icon: <Wrench className="h-6 w-6" />,
      skills: ["VS Code", "Git & GitHub", "MS Excel", "Adobe Photoshop"],
      primary: ["Git & GitHub", "VS Code"]
    }
  ];

  const keyHighlights = [
    "React.js Development",
    "JavaScript ES6+", 
    "Responsive Web Design",
    "MERN Stack",
    "Version Control (Git)",
    "Frontend Optimization"
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Skills & Technologies</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Proficient in modern web development technologies with a focus on 
              <span className="text-primary font-semibold"> frontend development</span> and 
              <span className="text-primary font-semibold"> user experience</span>
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6"></div>
          </div>

          {/* Key Highlights */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-8">Key Areas of Expertise</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {keyHighlights.map((skill) => (
                <Button key={skill} variant="skill" className="text-sm">
                  {skill}
                </Button>
              ))}
            </div>
          </div>

          {/* Skill Categories */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <Card 
                key={index}
                className="p-8 card-gradient shadow-card border-0 hover:shadow-elegant transition-smooth group"
              >
                <div className="flex items-center mb-6">
                  <div className="text-primary group-hover:text-primary-glow transition-smooth mr-4">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold group-hover:text-primary transition-smooth">
                    {category.title}
                  </h3>
                </div>
                
                <div className="space-y-3">
                  {category.skills.map((skill) => {
                    const isPrimary = category.primary.includes(skill);
                    return (
                      <div 
                        key={skill}
                        className={`flex items-center justify-between p-3 rounded-lg transition-smooth ${
                          isPrimary 
                            ? "bg-primary/10 border border-primary/20" 
                            : "bg-muted/50 hover:bg-muted"
                        }`}
                      >
                        <span className={`font-medium ${
                          isPrimary ? "text-primary" : "text-foreground"
                        }`}>
                          {skill}
                        </span>
                        {isPrimary && (
                          <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                            Key Skill
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </Card>
            ))}
          </div>

          {/* Languages */}
          <Card className="mt-12 p-8 card-gradient shadow-card border-0 text-center">
            <h3 className="text-xl font-bold mb-6">Languages</h3>
            <div className="flex justify-center gap-8">
              <div className="text-center">
                <div className="text-lg font-semibold text-primary">Tamil</div>
                <div className="text-sm text-muted-foreground">Native</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-primary">English</div>
                <div className="text-sm text-muted-foreground">Proficient</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;