
import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Code, Palette, Rocket, Users } from 'lucide-react';

const AboutSection = () => {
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

  const features = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code following best practices."
    },
    {
      icon: Palette,
      title: "Creative Design",
      description: "Combining technical skills with creative vision to build beautiful interfaces."
    },
    {
      icon: Rocket,
      title: "Performance",
      description: "Optimizing applications for speed, SEO, and exceptional user experience."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working effectively in teams using Agile methodologies and modern tools."
    }
  ];

  return (
  <section ref={sectionRef} className="py-24 relative w-full flex justify-center items-center">
      <div className="container mx-auto px-4 w-full flex justify-center">
        <div className="max-w-4xl w-full flex flex-col items-center justify-center mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Beginner MERN Stack Developer eager to learn and build modern web applications, 
              with a strong interest in creating user-friendly and efficient solutions.

            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full justify-center mx-auto">
            {/* Left Column - Text Content */}
            <div className={`space-y-6 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            } w-full flex flex-col items-center justify-center mx-auto`}>
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-white">
                  Turning Ideas Into Reality
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  I'm a dedicated developer who loves crafting digital experiences that make a difference. 
                  With expertise in modern web technologies, I specialize in building responsive, 
                  user-centric applications that solve real-world problems.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  My journey in tech started with curiosity and has evolved into a passion for 
                  creating clean, efficient code and beautiful user interfaces. I believe in 
                  continuous learning and staying updated with the latest industry trends.
                </p>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 pt-6 w-full mx-auto">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">3+</div>
                  <div className="text-gray-400">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">1+</div>
                  <div className="text-gray-400">Years Experience</div>
                </div>
              </div>
            </div>

            {/* Right Column - Feature Cards */}
            <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            } w-full justify-center mx-auto`}>
              {features.map((feature, index) => (
                <Card 
                  key={feature.title}
                  className={`glass-effect p-6 border-white/10 hover:border-white/20 transition-all duration-500 group hover:scale-105 transform ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 200}ms` }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">{feature.title}</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
