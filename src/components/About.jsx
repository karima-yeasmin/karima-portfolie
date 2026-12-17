import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code2,
  HeartHandshake,
  Palette,
  CheckCircle2,
  Plane,
  CookingPot,
} from "lucide-react";
import { about } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const hobbyIcons = [Palette, CookingPot, Plane];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="border-t border-[#E7E2DA] bg-white py-16 sm:py-24 dark:border-zinc-800 dark:bg-[#121817]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="about-reveal max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
            01 / About Me
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            {about.headline}
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Programming Journey & Type of Work */}
          <div className="space-y-6 lg:col-span-7">
            <div className="about-reveal rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] p-6 sm:p-7 dark:border-zinc-800 dark:bg-zinc-900/70">
              <div className="flex items-center gap-2.5 text-teal-800 dark:text-teal-300">
                <Code2 className="h-5 w-5" />
                <h3 className="font-display text-lg font-bold">
                  My Programming Journey
                </h3>
              </div>
              <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-300">
                {about.journey}
              </p>
            </div>

            <div className="about-reveal rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] p-6 sm:p-7 dark:border-zinc-800 dark:bg-zinc-900/70">
              <div className="flex items-center gap-2.5 text-amber-700 dark:text-amber-400">
                <HeartHandshake className="h-5 w-5" />
                <h3 className="font-display text-lg font-bold">
                  The Work I Enjoy Most
                </h3>
              </div>
              <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-300">
                {about.workEnjoyed}
              </p>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {about.personalityTraits.map((trait) => (
                  <motion.div
                    key={trait}
                    whileHover={{ x: 3 }}
                    className="flex items-center gap-2 rounded-xl border border-[#E7E2DA] bg-white px-3.5 py-2.5 text-sm font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
                    <span>{trait}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Hobbies & Life Outside Code */}
          <div className="about-reveal lg:col-span-5">
            <div className="h-full rounded-2xl border border-[#E7E2DA] bg-gradient-to-b from-[#F5EFE6] to-[#FAF8F5] p-6 sm:p-7 dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-950">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Beyond the Keyboard
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-zinc-900 dark:text-white">
                Hobbies & Interests
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Stepping away from screens keeps my creativity sharp and gives
                me fresh perspective on problem solving.
              </p>

              <div className="mt-6 space-y-4">
                {about.hobbies.map((hobby, idx) => {
                  const Icon = hobbyIcons[idx % hobbyIcons.length];
                  return (
                    <motion.div
                      key={hobby.title}
                      whileHover={{ y: -3 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 24,
                      }}
                      className="rounded-xl border border-[#E7E2DA] bg-white p-4 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-700/10 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <h4 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                            {hobby.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {hobby.detail}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              <video
                src="/public/images/julie - Copy.mp4"
                controls
                playsInline
                preload="metadata"
                className="mt-6 w-full rounded-xl border border-[#E7E2DA] bg-black dark:border-zinc-800"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
