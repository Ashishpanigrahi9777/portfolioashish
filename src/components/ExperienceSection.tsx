
import { useEffect, useRef, useState } from 'react';

const ExperienceSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      role: "Senior Full-Stack Developer",
      company: "Tech Innovators Inc.",
      period: "2022 - Present",
      description: "Led development of scalable web applications using React and Node.js. Mentored junior developers and implemented CI/CD pipelines that reduced deployment time by 60%.",
      achievements: [
        "Built 15+ production applications serving 100K+ users",
        "Improved application performance by 40%",
        "Led a team of 5 developers"
      ]
    },
    {
      role: "Frontend Developer",
      company: "Digital Solutions LLC",
      period: "2021 - 2022",
      description: "Developed responsive web applications and collaborated with UX/UI designers to create intuitive user interfaces. Specialized in React ecosystem and modern CSS frameworks.",
      achievements: [
        "Developed 10+ responsive web applications",
        "Reduced loading time by 35%",
        "Implemented automated testing suite"
      ]
    },
    {
      role: "Junior Web Developer",
      company: "StartUp Dynamics",
      period: "2020 - 2021",
      description: "Started my professional journey building websites and learning modern web development practices. Contributed to various client projects and internal tools.",
      achievements: [
        "Built 20+ websites for clients",
        "Learned React, Node.js, and MongoDB",
        "Contributed to open-source projects"
      ]
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              My professional journey and the impact I've made at various organizations.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-600"></div>

            {experiences.map((exp, index) => (
              <div
                key={exp.role}
                className={`relative mb-12 pl-20 transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}
                style={{ transitionDelay: `${index * 300}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full border-4 border-background"></div>

                {/* Content */}
                <div className="glass-effect p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 group">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white group-hover:text-blue-300 transition-colors">
                        {exp.role}
                      </h3>
                      <h4 className="text-lg text-purple-400 font-medium">{exp.company}</h4>
                    </div>
                    <div className="text-gray-400 text-sm mt-2 md:mt-0">
                      {exp.period}
                    </div>
                  </div>

                  <p className="text-gray-300 leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  <div className="space-y-2">
                    <h5 className="text-white font-medium mb-3">Key Achievements:</h5>
                    {exp.achievements.map((achievement, achIndex) => (
                      <div
                        key={achIndex}
                        className="flex items-start space-x-3"
                      >
                        <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-300 text-sm">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
