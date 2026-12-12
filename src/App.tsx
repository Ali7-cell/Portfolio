import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import CaseStudy from './pages/CaseStudy';
import Startup from './pages/Startup';

export type PageView = 'home' | 'case-study' | 'startup';
export type ThemeMode = 'light' | 'dark';

function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });

  const [currentPage, setCurrentPage] = useState<PageView>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#startup' || window.location.pathname === '/startup') {
        return 'startup';
      }
      if (hash === '#case-study' || window.location.pathname === '/case-study') {
        return 'case-study';
      }
    }
    return 'home';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#startup') {
        setCurrentPage('startup');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#case-study') {
        setCurrentPage('case-study');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (
        hash === '' ||
        hash === '#home' ||
        hash === '#about' ||
        hash === '#skills' ||
        hash === '#projects' ||
        hash === '#experience' ||
        hash === '#education' ||
        hash === '#contact'
      ) {
        setCurrentPage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageView) => {
    setCurrentPage(page);
    if (page === 'case-study') {
      window.location.hash = '#case-study';
    } else if (page === 'startup') {
      window.location.hash = '#startup';
    } else {
      window.location.hash = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased transition-colors duration-300">
        <AmbientBackground />

        <Navbar
          currentPage={currentPage}
          onNavigate={navigateTo}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="relative" style={{ zIndex: 1 }}>
          {currentPage === 'startup' ? (
            <Startup onBackToHome={() => navigateTo('home')} />
          ) : currentPage === 'case-study' ? (
            <CaseStudy onBackToHome={() => navigateTo('home')} />
          ) : (
            <>
              <Hero onOpenCaseStudy={() => navigateTo('case-study')} />
              <About />
              <Skills />
              <Projects onOpenCaseStudy={() => navigateTo('case-study')} />
              <Education />
              <Contact />
            </>
          )}
          <Footer />
        </main>

        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}

export default App;
