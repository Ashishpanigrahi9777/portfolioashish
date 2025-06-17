
import { Button } from '@/components/ui/button';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-4 text-center relative z-20">
        <div className="max-w-4xl mx-auto">
          {/* Animated Badge */}
          <div className={`inline-flex items-center px-6 py-3 bg-white/5 border border-white/10 rounded-full mb-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="w-3 h-3 bg-green-400 rounded-full mr-3 animate-pulse"></span>
            <span className="text-sm text-gray-300">Available for Full-time Opportunities</span>
          </div>
          
          {/* Main Heading with Typewriter Effect */}
          <div className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="block text-white">Hello, I'm</span>
              <span className="block gradient-text animate-gradient-shift bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-300% text-transparent bg-clip-text">
                Your Developer
              </span>
            </h1>
          </div>
          
          {/* Animated Subtitle */}
          <p className={`text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Full-Stack Developer specializing in React, Node.js, and modern web technologies. 
            I create beautiful, responsive, and user-friendly applications that solve real-world problems.
          </p>
          
          {/* Animated CTA Buttons */}
          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-lg px-8 py-4 h-auto group transform hover:scale-105 transition-all duration-300"
              onClick={() => scrollToSection('projects')}
            >
              View My Work
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="ghost" 
              className="text-white hover:bg-white/10 text-lg px-8 py-4 h-auto group border border-white/20 hover:border-white/40 transition-all duration-300"
              onClick={() => window.open('/resume.pdf', '_blank')}
            >
              <Download className="mr-2 w-5 h-5 group-hover:animate-bounce" />
              Download Resume
            </Button>
          </div>
          
          {/* Social Links */}
          <div className={`flex items-center justify-center space-x-6 mb-12 transition-all duration-1000 delay-900 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" 
               className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:scale-110">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
               className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:scale-110">
              <Linkedin size={20} />
            </a>
            <a href="mailto:your.email@example.com"
               className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:scale-110">
              <Mail size={20} />
            </a>
          </div>
          
          {/* Scroll Indicator */}
          <div className={`flex flex-col items-center text-gray-400 transition-all duration-1000 delay-1100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="text-sm mb-2">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50 pointer-events-none"></div>
    </section>
  );
};

export default HeroSection;
