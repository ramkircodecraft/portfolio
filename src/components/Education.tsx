import { Card } from "@/components/ui/card";
import { GraduationCap, Award, Calendar, MapPin } from "lucide-react";

const Education = () => {
  const educationData = [
    {
      degree: "B.E Computer Science",
      institution: "SCAD College of Engineering & Technology",
      duration: "2022 - Present",
      grade: "7.4 CGPA",
      status: "Final Year",
      location: "Tamil Nadu, India",
      highlights: ["Software Development Focus", "Strong Academic Performance", "Frontend Specialization"]
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Amir Jamal Hr Sec School",
      duration: "2021 - 2022",
      grade: "68%",
      status: "Completed",
      location: "Tamil Nadu, India",
      highlights: ["Science Stream", "Mathematics Focus", "College Preparation"]
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Amir Jamal Hr Sec School",
      duration: "2019 - 2020",
      grade: "83%",
      status: "Completed",
      location: "Tamil Nadu, India",
      highlights: ["Strong Foundation", "Consistent Performance", "Academic Excellence"]
    }
  ];

  const achievements = [
    {
      title: "Web Development Internship",
      organization: "Corizo",
      period: "August - September 2024",
      description: "Completed comprehensive internship in web development stream, gaining hands-on experience in modern development practices"
    },
    {
      title: "International Project Competition",
      organization: "Vel Tech (VISAI 2024)",
      period: "February 23-24, 2024",
      description: "Participated in international project competition, showcasing technical skills and innovative solutions"
    },
    {
      title: "Python Programming Certification",
      organization: "Udemy",
      period: "2024",
      description: "Completed comprehensive Python programming course, expanding technical skill set beyond web development"
    }
  ];

  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Education & Achievements</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              My academic journey and professional achievements in 
              <span className="text-primary font-semibold"> computer science</span> and 
              <span className="text-primary font-semibold"> software development</span>
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6"></div>
          </div>

          {/* Education Timeline */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <GraduationCap className="h-6 w-6 mr-3 text-primary" />
              Academic Background
            </h3>
            
            <div className="space-y-6">
              {educationData.map((edu, index) => (
                <Card 
                  key={index}
                  className="p-6 card-gradient shadow-card border-0 hover:shadow-elegant transition-smooth group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-4 mb-3">
                        <h3 className="text-xl font-bold group-hover:text-primary transition-smooth">
                          {edu.degree}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          edu.status === "Final Year" 
                            ? "bg-primary/10 text-primary border border-primary/20" 
                            : "bg-muted text-muted-foreground"
                        }`}>
                          {edu.status}
                        </span>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <p className="text-foreground font-medium">{edu.institution}</p>
                        <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {edu.duration}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {edu.location}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {edu.highlights.map((highlight) => (
                          <span 
                            key={highlight}
                            className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full border border-border"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 lg:mt-0 lg:ml-6 text-center lg:text-right">
                      <div className="text-2xl font-bold text-primary">{edu.grade}</div>
                      <div className="text-sm text-muted-foreground">Grade</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <Award className="h-6 w-6 mr-3 text-primary" />
              Achievements & Certifications
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <Card 
                  key={index}
                  className="p-6 card-gradient shadow-card border-0 hover:shadow-elegant transition-smooth group h-full"
                >
                  <div className="flex items-start mb-4">
                    <Award className="h-5 w-5 text-primary group-hover:text-primary-glow transition-smooth mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold group-hover:text-primary transition-smooth">
                        {achievement.title}
                      </h4>
                      <p className="text-sm text-primary font-medium">{achievement.organization}</p>
                      <p className="text-xs text-muted-foreground mt-1">{achievement.period}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {achievement.description}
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

export default Education;