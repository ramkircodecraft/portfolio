import { Card } from "@/components/ui/card";
import { Code2, Lightbulb, Users, Target } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: <Code2 className="h-6 w-6" />,
      title: "Frontend Focus",
      description: "Passionate about creating beautiful, responsive user interfaces"
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Quick Learner",
      description: "Always eager to adopt new technologies and frameworks"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Team Player",
      description: "Collaborative approach to building digital solutions"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Goal Oriented",
      description: "Seeking internship opportunities to apply technical skills"
    }
  ];

  return (
    <section id="about" className="py-20 section-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">About Me</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Card className="p-8 card-gradient shadow-card border-0">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  I'm a motivated final-year <span className="text-primary font-semibold">Computer Science Engineering</span> student 
                  with a strong foundation in <span className="text-primary font-semibold">software development</span> and a genuine 
                  passion for <span className="text-primary font-semibold">frontend technologies</span>.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground mt-4">
                  My journey in web development has been driven by curiosity and a commitment to 
                  <span className="text-primary font-semibold"> continuous learning</span>. I believe in building 
                  <span className="text-primary font-semibold"> innovative digital solutions</span> through 
                  collaborative teamwork and modern development practices.
                </p>
              </Card>

              <div className="flex flex-wrap gap-3">
                {["Problem Solving", "Creative Thinking", "Adaptable", "Detail-Oriented", "Self-Motivated"].map((trait) => (
                  <span 
                    key={trait}
                    className="px-4 py-2 bg-muted text-muted-foreground rounded-full text-sm font-medium border border-border hover:bg-primary hover:text-primary-foreground transition-smooth"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <Card 
                  key={index}
                  className="p-6 card-gradient shadow-card border-0 hover:shadow-elegant transition-smooth group cursor-pointer"
                >
                  <div className="text-primary mb-4 group-hover:text-primary-glow transition-smooth">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-smooth">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;