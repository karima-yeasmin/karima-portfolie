import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SmoothScrollProvider, useSmoothScroll } from './context/SmoothScrollContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
// import Experience from './components/Experience';
import Projects from './components/Projects';
import CraftSection from './components/CraftSection';
import BlogSection from './components/BlogSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import ProjectDetailsPage from './components/ProjectDetailsPage';
import BlogDetailPage from './components/BlogDetailPage';

function HomePage({ onOpenResume }) {
  const location = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const target = location.state?.scrollTo;
    if (target) {
      const timer = setTimeout(() => {
        scrollTo(`#${target}`, { offset: -72 });
      }, 90);
      return () => clearTimeout(timer);
    }
    ScrollTrigger.refresh();
    return undefined;
  }, [location.state, scrollTo]);

  return (
    <main>
      <Hero onOpenResume={onOpenResume} />
      <About />
      <Skills />
      <Education />
      {/* <Experience /> */}
      <Projects />
      <CraftSection />
      <BlogSection />
      <Contact />
    </main>
  );
}

function AppContent() {
  const [darkMode, setDarkMode] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    if (resumeOpen) {
      stopScroll();
    } else {
      startScroll();
    }
  }, [resumeOpen, stopScroll, startScroll]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#18181B] transition-colors duration-300 dark:bg-[#0E1312] dark:text-zinc-100">
      <Navbar darkMode={darkMode} onToggleDark={() => setDarkMode((prev) => !prev)} />
      <Routes>
        <Route path="/" element={<HomePage onOpenResume={() => setResumeOpen(true)} />} />
        <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
      </Routes>
      <Footer />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
