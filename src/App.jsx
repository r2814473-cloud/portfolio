import { useState, useEffect, useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { navLinks } from './data/portfolioData';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import SpotlightBackground from './components/SpotlightBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Workshops from './components/Workshops';
import Learning from './components/Learning';
import Terminal from './components/Terminal';
import CareerObjective from './components/CareerObjective';
import Contact from './components/Contact';
import Footer from './components/Footer';
import NotFound from './components/NotFound';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(() => {
    const path = window.location.pathname;
    return path !== '/' && path !== '/index.html';
  });

  const sectionIds = useMemo(() => navLinks.map((l) => l.id), []);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  const handleGoHome = () => {
    window.history.pushState({}, '', '/');
    setIsNotFound(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <LoadingScreen isLoading={isLoading} />
        <ScrollProgress />
        <SpotlightBackground theme={theme} />

        {isNotFound ? (
          <NotFound onGoHome={handleGoHome} />
        ) : (
          <>
            <Navbar
              activeSection={activeSection}
              theme={theme}
              toggleTheme={toggleTheme}
            />
            <main>
              <Hero />
              <About />
              <Skills />
              <Education />
              <Projects />
              <Achievements />
              <Certifications />
              <Workshops />
              <Learning />
              <Terminal />
              <CareerObjective />
              <Contact />
            </main>
            <Footer />
          </>
        )}
      </div>
    </MotionConfig>
  );
}
