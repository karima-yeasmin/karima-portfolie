import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { useSmoothScroll } from '../context/SmoothScrollContext';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'About', target: 'about' },
  { label: 'Skills', target: 'skills' },
  { label: 'Education', target: 'education' },
  // { label: 'Experience', target: 'experience' },
  { label: 'Projects', target: 'projects' },
  { label: 'Craft', target: 'craft' },
  { label: 'Blog', target: 'blog' },
  { label: 'Contact', target: 'contact' },
];

export default function Navbar({ darkMode, onToggleDark }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const progressRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      if (location.pathname !== '/') return;
      const scrollPos = window.scrollY + 140;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].target);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].target);
          return;
        }
      }
      setActiveSection('');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!progressRef.current) return;
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [location.pathname]);

  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    scrollTo(`#${sectionId}`, { offset: -72 });
  };

  const handleBrandClick = () => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      scrollTo(0, { immediate: true });
    } else {
      scrollTo(0);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E7E2DA] bg-[#FAF8F5]/90 backdrop-blur-md shadow-xs dark:border-zinc-800 dark:bg-[#0E1312]/90'
          : 'bg-[#FAF8F5]/75 backdrop-blur-sm dark:bg-[#0E1312]/75'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleBrandClick}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 font-display text-base font-bold text-white shadow-xs transition-transform group-hover:scale-105 dark:bg-teal-600">
            K
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            {profile.shortName}
            <span className="text-teal-700 dark:text-teal-400">.</span>
          </span>
        </motion.button>

        {/* Desktop Links with Framer Motion shared layoutId pill */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = location.pathname === '/' && activeSection === link.target;
            return (
              <li key={link.target} className="relative">
                <button
                  type="button"
                  onClick={() => handleNavClick(link.target)}
                  className={`relative z-10 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-teal-800 dark:text-teal-300'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-teal-700/10 dark:bg-teal-400/15"
                    />
                  )}
                  {link.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onToggleDark}
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E2DA] bg-white text-zinc-700 transition-colors hover:border-teal-700/40 hover:text-teal-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-teal-500/40 dark:hover:text-teal-300"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleNavClick('contact')}
            className="hidden items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-700 sm:inline-flex dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            Hire Me
            <ArrowUpRight className="h-4 w-4" />
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E2DA] bg-white text-zinc-800 lg:hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* GSAP ScrollTrigger Reading Progress Hairline */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-gradient-to-r from-teal-700 via-teal-500 to-amber-500 will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* Mobile / Tablet Drawer with Framer Motion AnimatePresence */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[#E7E2DA] bg-[#FAF8F5] lg:hidden dark:border-zinc-800 dark:bg-[#0E1312]"
          >
            <div className="px-4 py-4">
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {navLinks.map((link) => (
                  <li key={link.target}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(link.target)}
                      className="w-full rounded-xl border border-[#E7E2DA] bg-white px-3 py-2.5 text-left text-sm font-medium text-zinc-700 transition-colors hover:border-teal-600 hover:text-teal-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-teal-500"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 sm:hidden"
              >
                Let’s Work Together
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
