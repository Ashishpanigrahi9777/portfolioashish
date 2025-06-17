
import { useEffect, useState } from 'react';

interface DynamicBackgroundProps {
  currentSection: string;
}

const DynamicBackground = ({ currentSection }: DynamicBackgroundProps) => {
  const [currentColors, setCurrentColors] = useState({
    primary: 'slate-900',
    secondary: 'purple-900/20',
    accent: 'blue-500'
  });

  const sectionColors = {
    home: {
      primary: 'slate-900',
      secondary: 'purple-900/20',
      accent: 'blue-500',
      gradient: 'from-slate-900 via-purple-900/20 to-slate-900'
    },
    about: {
      primary: 'emerald-900',
      secondary: 'teal-900/20',
      accent: 'emerald-400',
      gradient: 'from-emerald-900 via-teal-900/20 to-emerald-900'
    },
    skills: {
      primary: 'orange-900',
      secondary: 'red-900/20',
      accent: 'orange-400',
      gradient: 'from-orange-900 via-red-900/20 to-orange-900'
    },
    projects: {
      primary: 'indigo-900',
      secondary: 'blue-900/20',
      accent: 'indigo-400',
      gradient: 'from-indigo-900 via-blue-900/20 to-indigo-900'
    },
    experience: {
      primary: 'pink-900',
      secondary: 'rose-900/20',
      accent: 'pink-400',
      gradient: 'from-pink-900 via-rose-900/20 to-pink-900'
    },
    contact: {
      primary: 'cyan-900',
      secondary: 'sky-900/20',
      accent: 'cyan-400',
      gradient: 'from-cyan-900 via-sky-900/20 to-cyan-900'
    }
  };

  useEffect(() => {
    const colors = sectionColors[currentSection as keyof typeof sectionColors] || sectionColors.home;
    setCurrentColors(colors);
  }, [currentSection]);

  return (
    <div className="fixed inset-0 z-0">
      {/* Animated gradient background */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br ${sectionColors[currentSection as keyof typeof sectionColors]?.gradient || sectionColors.home.gradient} transition-all duration-2000 ease-in-out`}
      />
      
      {/* Floating orbs that change color based on section */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full opacity-20 blur-xl transition-all duration-3000 ease-in-out`}
            style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, ${
                currentSection === 'home' ? 'rgba(59, 130, 246, 0.3)' :
                currentSection === 'about' ? 'rgba(16, 185, 129, 0.3)' :
                currentSection === 'skills' ? 'rgba(251, 146, 60, 0.3)' :
                currentSection === 'projects' ? 'rgba(99, 102, 241, 0.3)' :
                currentSection === 'experience' ? 'rgba(236, 72, 153, 0.3)' :
                'rgba(6, 182, 212, 0.3)'
              }, transparent)`,
              animation: `float ${6 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`
            }}
          />
        ))}
      </div>

      {/* Dynamic mesh gradient overlay */}
      <div 
        className="absolute inset-0 opacity-30 transition-all duration-2000"
        style={{
          background: `
            radial-gradient(at 40% 20%, ${
              currentSection === 'home' ? 'rgb(59, 130, 246)' :
              currentSection === 'about' ? 'rgb(16, 185, 129)' :
              currentSection === 'skills' ? 'rgb(251, 146, 60)' :
              currentSection === 'projects' ? 'rgb(99, 102, 241)' :
              currentSection === 'experience' ? 'rgb(236, 72, 153)' :
              'rgb(6, 182, 212)'
            } 0px, transparent 50%),
            radial-gradient(at 80% 0%, ${
              currentSection === 'home' ? 'rgb(147, 51, 234)' :
              currentSection === 'about' ? 'rgb(20, 184, 166)' :
              currentSection === 'skills' ? 'rgb(239, 68, 68)' :
              currentSection === 'projects' ? 'rgb(79, 70, 229)' :
              currentSection === 'experience' ? 'rgb(219, 39, 119)' :
              'rgb(14, 165, 233)'
            } 0px, transparent 50%),
            radial-gradient(at 40% 40%, ${
              currentSection === 'home' ? 'rgb(236, 72, 153)' :
              currentSection === 'about' ? 'rgb(52, 211, 153)' :
              currentSection === 'skills' ? 'rgb(245, 101, 101)' :
              currentSection === 'projects' ? 'rgb(129, 140, 248)' :
              currentSection === 'experience' ? 'rgb(244, 114, 182)' :
              'rgb(56, 189, 248)'
            } 0px, transparent 50%)
          `
        }}
      />
    </div>
  );
};

export default DynamicBackground;
