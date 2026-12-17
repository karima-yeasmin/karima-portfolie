import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Compass, CheckSquare, Terminal } from 'lucide-react';
import { craftPrinciples, nowItems } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function CraftSection() {
  const [selectedId, setSelectedId] = useState(craftPrinciples[0].id);
  const sectionRef = useRef(null);

  const activePrinciple =
    craftPrinciples.find((p) => p.id === selectedId) || craftPrinciples[0];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.craft-bento', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="craft"
      className="border-t border-[#E7E2DA] bg-[#FAF8F5] py-16 sm:py-24 dark:border-zinc-800 dark:bg-[#0E1312]"
    >
      <div className="mx-auto max-w-6xl  px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
            06 / BEHIND THE CRAFT (WHAT MAKES ME DIFFERENT)
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
           How I Learn, Create & Build
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-300">
           Every project is a new opportunity to learn something, explore creative ideas, and improve my skills. Here's a little look at how I approach coding, design, and problem-solving.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Interactive Principles Selector with Framer Motion layoutId + AnimatePresence */}
          <div className="craft-bento rounded-2xl border border-[#E7E2DA] bg-white p-6 shadow-2xs lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-900/80">
            <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-white">
              <Sparkles className="h-4 w-4 text-teal-700 dark:text-teal-400" />
              <span>Interactive Engineering Playbook</span>
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {craftPrinciples.map((item) => {
                const isSelected = item.id === activePrinciple.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`relative overflow-hidden rounded-xl border p-3.5 text-left transition-colors ${
                      isSelected
                        ? 'border-teal-700 dark:border-teal-400'
                        : 'border-[#E7E2DA] bg-[#FAF8F5] hover:border-teal-700/40 dark:border-zinc-800 dark:bg-zinc-950'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="craftActiveTab"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 bg-teal-700/8 dark:bg-teal-400/10"
                      />
                    )}
                    <span className="relative z-10 font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                      {item.metric}
                    </span>
                    <p className="relative z-10 mt-1 font-display text-sm font-bold text-zinc-900 dark:text-white">
                      {item.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Principle Deep Dive with AnimatePresence */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePrinciple.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="mt-5 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] p-5 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                    {activePrinciple.title}
                  </h3>
                  <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-800 dark:text-amber-300">
                    {activePrinciple.metric}
                  </span>
                </div>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                  {activePrinciple.summary}
                </p>

                <div className="mt-4 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                  <p className="flex items-center gap-1.5 font-mono text-xs font-semibold text-teal-800 dark:text-teal-300">
                    <Terminal className="h-3.5 w-3.5" />
                    In Practice: {activePrinciple.exampleTitle}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {activePrinciple.exampleBody}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Bento: "Now" Snapshot + Ship Checklist */}
          <div className="craft-bento flex flex-col gap-6 lg:col-span-5">
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="rounded-2xl border border-[#E7E2DA] bg-gradient-to-br from-teal-900 to-zinc-900 p-6 text-white shadow-sm dark:border-zinc-800"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4 text-teal-300" />
                  <h3 className="font-display text-base font-bold">What I’m Focused On Now</h3>
                </div>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-teal-200">
                  Live Snapshot
                </span>
              </div>

              <dl className="mt-5 space-y-3.5">
                {nowItems.map((entry) => (
                  <div key={entry.label} className="border-b border-white/10 pb-3 last:border-0 last:pb-0">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-teal-300/90">
                      {entry.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-white/95">{entry.value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="rounded-2xl border border-[#E7E2DA] bg-white p-6 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/80"
            >
              <div className="flex items-center gap-2 font-display text-base font-bold text-zinc-900 dark:text-white">
                <CheckSquare className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                 My Development Checklist
              </div>
              <ul className="mt-4 space-y-2 text-xs text-zinc-600 dark:text-zinc-300">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-700 dark:bg-teal-400" />
                  Writing clean and organized code
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-700 dark:bg-teal-400" />
                  Building responsive and user-friendly websites
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-700 dark:bg-teal-400" />
                 Testing features and fixing coding errors
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
