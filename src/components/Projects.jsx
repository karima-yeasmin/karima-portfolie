import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, FolderGit2 } from 'lucide-react';
import { projects } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        y: 32,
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
      id="projects"
      className="border-t border-[#E7E2DA] bg-white py-16 sm:py-24 dark:border-zinc-800 dark:bg-[#121817]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
              05 / Featured Projects
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              Selected work
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-300">
              Each project solves a real user workflow. Click View More / Details to inspect the stack, challenges solved, and roadmap.
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <FolderGit2 className="h-4 w-4 text-teal-700 dark:text-teal-400" />
            {projects.length} Showcase Case Studies
          </span>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <motion.article
              key={project.slug}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="project-card group flex flex-col overflow-hidden rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] shadow-2xs transition-colors hover:border-teal-700/40 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-teal-500/40"
            >
              {/* Project Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-200 dark:bg-zinc-800">
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-zinc-900/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-xs">
                  {project.year}
                </span>
              </div>

              {/* Project Name, Summary, Tech Preview & View More / Details Button */}
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-[11px] font-medium text-teal-700 dark:text-teal-400">
                  {project.category}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-zinc-900 dark:text-white">
                  {project.name}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {project.shortSummary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E7E2DA] bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-zinc-500">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                <div className="mt-6 border-t border-[#E7E2DA] pt-4 dark:border-zinc-800">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500"
                  >
                    View More / Details
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
