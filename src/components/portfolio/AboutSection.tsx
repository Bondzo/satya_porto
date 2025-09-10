import { Code, Palette, Rocket, Users } from 'lucide-react';

const AboutSection = () => {
  const skills = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "React, TypeScript, Next.js, Tailwind CSS",
      level: 78
    },
    {
      icon: Rocket,
      title: "Backend Development", 
      description: "Node.js, Python, PostgreSQL, APIs",
      level: 37
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Figma, Adobe Creative Suite, Prototyping",
      level: 80
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Git, Agile, Code Review, Mentoring",
      level: 78
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 hero-title">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Hallo Saya Satya Novario, siswa SMKN 2 yang sedang fokus di bidang Frontend Development dengan React, TypeScript, Next.js, dan Tailwind CSS.  
            Saat ini saya juga dalam proses belajar Backend Development untuk menjadi Full-Stack Developer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="card-gatcha p-6 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                  <skill.icon className="w-6 h-6 text-primary" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2 text-foreground">
                    {skill.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {skill.description}
                  </p>
                  
                  {/* Skill Level Bar */}
                  <div className="relative">
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary/60 to-primary rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground mt-1 block">
                      {skill.level}% Proficiency
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Personal Statement */}
        <div className="card-gatcha p-8 text-center">
          <blockquote className="text-lg italic text-muted-foreground leading-relaxed">
            “Code is more than syntax; it’s the art of building meaningful solutions.”
          </blockquote>
          <cite className="text-primary font-medium mt-4 block">— My Development Philosophy</cite>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;