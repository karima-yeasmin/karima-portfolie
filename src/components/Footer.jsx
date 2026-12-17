import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Twitter, Facebook } from 'lucide-react';
import { profile, socials } from '../data/portfolioData';
import { useSmoothScroll } from '../context/SmoothScrollContext';

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Twitter: Twitter,
  Facebook: Facebook,
};

export default function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="border-t border-[#E7E2DA] bg-white py-10 dark:border-zinc-800 dark:bg-[#121817]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-bold text-zinc-900 dark:text-white">
            {profile.name}
            <span className="text-teal-700 dark:text-teal-400">.</span>
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} {profile.name} • Crafted with React, Framer Motion, GSAP & Lenis.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {socials.map((item) => {
            const Icon = socialIcons[item.name];
            return (
              <motion.a
                key={item.name}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                aria-label={item.name}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] text-zinc-600 transition-colors hover:border-teal-700 hover:text-teal-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-teal-400 dark:hover:text-teal-300"
              >
                {Icon && <Icon className="h-4 w-4" />}
              </motion.a>
            );
          })}

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => scrollTo(0)}
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-teal-700 hover:text-teal-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
