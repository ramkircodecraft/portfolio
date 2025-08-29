import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Github, Linkedin, Code, Send, Download } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Phone className="h-5 w-5" />,
      label: "Phone",
      value: "+91 6379825763",
      href: "tel:+916379825763"
    },
    {
      icon: <Mail className="h-5 w-5" />,
      label: "Email",
      value: "ramkir6379@gmail.com",
      href: "mailto:ramkir6379@gmail.com"
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      label: "Location",
      value: "42c, Middle street, Neduvilai",
      href: "#"
    }
  ];

  const socialLinks = [
    {
      icon: <Github className="h-5 w-5" />,
      label: "GitHub",
      username: "ramkircodecraft",
      href: "https://github.com/ramkircodecraft",
      color: "hover:text-gray-600 dark:hover:text-gray-300"
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      label: "LinkedIn",
      username: "ramki-r",
      href: "https://www.linkedin.com/in/ramki-r",
      color: "hover:text-blue-600"
    },
    {
      icon: <Code className="h-5 w-5" />,
      label: "LeetCode",
      username: "rxmkii",
      href: "https://leetcode.com/u/rxmkii/",
      color: "hover:text-yellow-600"
    }
  ];

  return (
    <section id="contact" className="py-20 section-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Let's Connect</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to contribute to your team's success. Let's discuss opportunities in 
              <span className="text-primary font-semibold"> frontend development</span> and 
              <span className="text-primary font-semibold"> software engineering</span>
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Contact Information */}
            <Card className="p-8 card-gradient shadow-card border-0">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <Mail className="h-6 w-6 mr-3 text-primary" />
                Contact Information
              </h3>
              
              <div className="space-y-4 mb-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center group">
                    <div className="text-primary group-hover:text-primary-glow transition-smooth mr-4">
                      {info.icon}
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">{info.label}</div>
                      {info.href.startsWith('#') ? (
                        <div className="font-medium">{info.value}</div>
                      ) : (
                        <a 
                          href={info.href}
                          className="font-medium hover:text-primary transition-smooth"
                        >
                          {info.value}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="hero" className="flex-1" asChild>
                  <a href="mailto:ramkir6379@gmail.com">
                    <Send className="h-4 w-4 mr-2" />
                    Send Email
                  </a>
                </Button>
                <Button variant="outline" className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Download CV
                </Button>
              </div>
            </Card>

            {/* Social Links */}
            <Card className="p-8 card-gradient shadow-card border-0">
              <h3 className="text-2xl font-bold mb-6">Professional Profiles</h3>
              
              <div className="space-y-6">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-4 rounded-lg bg-muted/50 hover:bg-muted transition-smooth group border border-border hover:border-primary/20"
                  >
                    <div className={`text-muted-foreground group-hover:text-primary transition-smooth mr-4 ${social.color}`}>
                      {social.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium group-hover:text-primary transition-smooth">
                        {social.label}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        @{social.username}
                      </div>
                    </div>
                    <div className="text-muted-foreground group-hover:text-primary transition-smooth">
                      <Send className="h-4 w-4 rotate-45" />
                    </div>
                  </a>
                ))}
              </div>
            </Card>
          </div>

          {/* Call to Action */}
          <Card className="p-8 card-gradient shadow-card border-0 text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Something Great?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              I'm actively seeking <span className="text-primary font-semibold">position</span> 
              where I can apply my technical skills, learn from experienced developers, and contribute to meaningful projects. 
              Let's build something amazing together!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <a href="mailto:ramkir6379@gmail.com?subject=Internship Opportunity">
                  <Mail className="h-5 w-5 mr-2" />
                  Discuss Opportunities
                </a>
              </Button>
              
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;