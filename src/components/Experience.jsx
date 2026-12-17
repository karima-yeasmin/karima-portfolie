import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { experience } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);
  const timelineLineRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      if (timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.exp-timeline',
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: 0.5,
            },
          }
        );
      }

      gsap.from('.exp-card', {
        x: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.exp-timeline',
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
      id="experience"
      className="border-t border-[#E7E2DA] bg-[#FAF8F5] py-16 sm:py-24 dark:border-zinc-800 dark:bg-[#0E1312]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
            04 / Experience
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Where I’ve built & shipped in production
          </h2>
        </div>

        <div className="exp-timeline relative mt-10 space-y-6">
          {/* Background vertical line + GSAP animated progress line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-2 bottom-2 left-5 w-px bg-[#D8D1C7] dark:bg-zinc-800"
          />
          <div
            ref={timelineLineRef}
            aria-hidden="true"
            className="hidden md:block absolute top-2 bottom-2 left-5 w-[2px] -translate-x-[0.5px] origin-top bg-gradient-to-b from-teal-700 to-amber-600 dark:from-teal-400 dark:to-amber-400"
          />

          {experience.map((job) => (
            <article key={job.role + job.company} className="exp-card relative md:pl-14">
              <div className="hidden md:flex absolute top-6 left-2.5 h-5 w-5 items-center justify-center rounded-full border-2 border-teal-700 bg-[#FAF8F5] dark:border-teal-400 dark:bg-[#0E1312]">
                <span className="h-2 w-2 rounded-full bg-teal-700 dark:bg-teal-400" />
              </div>

              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                className="rounded-2xl border border-[#E7E2DA] bg-white p-6 shadow-2xs sm:p-7 dark:border-zinc-800 dark:bg-zinc-900/80"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
                        {job.role}
                      </h3>
                      <span className="rounded-full bg-teal-700/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-teal-800 dark:bg-teal-400/15 dark:text-teal-300">
                        {job.type}
                      </span>
                    </div>
                    <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-200">
                      <Briefcase className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                      {job.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#FAF8F5] px-2.5 py-1 font-mono dark:bg-zinc-950">
                      <Calendar className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                      {job.period}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#FAF8F5] px-2.5 py-1 dark:bg-zinc-950">
                      <MapPin className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                      {job.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {job.achievements.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600 dark:bg-amber-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
