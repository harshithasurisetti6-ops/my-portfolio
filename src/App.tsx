import React, { useState, useEffect } from 'react';
import { ParticleBackground } from './components/ParticleBackground';
import { CursorFollower } from './components/CursorFollower';
import { ScrollProgress } from './components/ScrollProgress';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { About } from './components/About';
import { TechStackBubbles } from './components/TechStackBubbles';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Certificates } from './components/Certificates';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleIntersection = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'certificates', 'education', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleIntersection, { passive: true });
    return () => window.removeEventListener('scroll', handleIntersection);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* 1. Animated Initial Loading Screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* 2. Top Neon Scroll Progress Bar */}
      <ScrollProgress />

      {/* 3. Mouse Follower Glow Spotlight & Reticle */}
      <CursorFollower />

      {/* 4. Interactive Physics Particle Mesh Background */}
      <ParticleBackground />

      {/* 5. Floating Sticky Glass Navbar */}
      <Navbar activeSection={activeSection} />

      {/* 6. Main Content Sections */}
      <main className="relative z-10">
        <Hero />
        <StatsBar />
        <About />
        <TechStackBubbles />
        <ExperienceTimeline />
        <FeaturedProjects />
        <Certificates />
        <Achievements />
        <Education />
        <Contact />
      </main>

      {/* 7. Footer */}
      <Footer />
    </div>
  );
};

export default App;
