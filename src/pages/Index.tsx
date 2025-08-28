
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
      <main className="w-full flex flex-col items-center justify-center">
        <div id="home" className="section-transition w-full flex justify-center">
          <HeroSection />
        </div>
        <div id="about" className="section-transition w-full flex justify-center">
          <AboutSection />
        </div>
        <div id="skills" className="section-transition w-full flex justify-center">
          <SkillsSection />
        </div>
        <div id="projects" className="section-transition w-full flex justify-center">
          <ProjectsSection />
        </div>
        <div id="experience" className="section-transition w-full flex justify-center">
          <ExperienceSection />
        </div>
        <div id="contact" className="section-transition w-full flex justify-center">
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
