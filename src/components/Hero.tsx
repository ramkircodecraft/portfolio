import { Button } from "@/components/ui/button";
import { ArrowDown, Download, Mail } from "lucide-react";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 section-gradient" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <span className="text-gradient">RAMKI R</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-medium">
              B.E Final Year Computer Science Engineering Student
            </p>
          </div>

          <div className="mb-8 max-w-2xl mx-auto">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Passionate <span className="text-primary font-semibold">Frontend Developer</span> with a strong foundation in 
              <span className="text-primary font-semibold"> React.js</span>, 
              <span className="text-primary font-semibold"> JavaScript</span>, and 
              <span className="text-primary font-semibold"> Modern Web Technologies</span>. 
              Quick to learn, adaptable, and always eager to take on new challenges in building innovative digital solutions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => scrollToSection("contact")}
              className="group"
            >
              <Mail className="h-5 w-5 group-hover:rotate-12 transition-transform" />
              Get In Touch
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => scrollToSection("projects")}
            >
              <Download className="h-5 w-5" />
              View Projects
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto text-center">
            <div className="p-4">
              <div className="text-2xl font-bold text-primary">7.4</div>
              <div className="text-sm text-muted-foreground">CGPA</div>
            </div>
            <div className="p-4">
              <div className="text-2xl font-bold text-primary">3+</div>
              <div className="text-sm text-muted-foreground">Projects</div>
            </div>
            <div className="p-4">
              <div className="text-2xl font-bold text-primary">5+</div>
              <div className="text-sm text-muted-foreground">Technologies</div>
            </div>
            <div className="p-4">
              <div className="text-2xl font-bold text-primary">1</div>
              <div className="text-sm text-muted-foreground">Internship</div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-primary hover:text-primary-glow transition-smooth animate-bounce"
        aria-label="Scroll to about section"
      >
        <ArrowDown className="h-6 w-6" />
      </button>
    </section>
  );
};

export default Hero;