
import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FloatingElements from '@/components/FloatingElements';
import WaterRipple from '@/components/WaterRipple';
import DynamicBackground from '@/components/DynamicBackground';

const Index = () => {
  const [currentSection, setCurrentSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setCurrentSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center">
      <DynamicBackground currentSection={currentSection} />
      <WaterRipple />
      <FloatingElements />
      <Header currentSection={currentSection} />
      <main className="w-full flex flex-col items-center justify-center px-4">
        <div id="home" className="section-transition w-full max-w-screen-lg mx-auto flex justify-center">
          <HeroSection />
        </div>
        <div id="about" className="w-full flex flex-col items-center justify-center px-4" >
          <AboutSection />
        </div>
        <div id="skills" className="w-full flex flex-col items-center justify-center px-4" >
          <SkillsSection />
        </div>
        <div id="projects" className="w-full flex flex-col items-center justify-center px-4">
          <ProjectsSection />
        </div>
        <div id="experience" className="w-full flex flex-col items-center justify-center px-4">
          <ExperienceSection />
        </div>
        <div id="contact" className="w-full flex flex-col items-center justify-center px-4">
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
