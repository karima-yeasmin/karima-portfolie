import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Award, Calendar } from 'lucide-react';
import { education } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.edu-card', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="border-t border-[#E7E2DA] bg-white py-16 sm:py-24 dark:border-zinc-800 dark:bg-[#121817]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
            03 / Educational Qualification
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
             My educational journey and current academic background.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {education.map((edu, index) => (
            <motion.article
              key={edu.degree}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className={`edu-card relative rounded-2xl border p-6 sm:p-7 transition-shadow hover:shadow-md ${
                index === 0
                  ? 'border-teal-700/30 bg-[#FAF8F5] dark:border-teal-500/30 dark:bg-zinc-900/80'
                  : 'border-[#E7E2DA] bg-[#FAF8F5]/60 dark:border-zinc-800 dark:bg-zinc-900/50'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white dark:bg-teal-600">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.period}
                    </span>
                    <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                      {edu.degree}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-sm font-semibold text-teal-800 dark:text-teal-300">
                {edu.institution}
              </p>

              <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-600/25 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-800 dark:border-amber-400/25 dark:text-amber-300">
                <Award className="h-3.5 w-3.5" />
                {edu.grade}
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {edu.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700 dark:bg-teal-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
