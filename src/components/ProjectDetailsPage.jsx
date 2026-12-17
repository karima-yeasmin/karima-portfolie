import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Layers,
  AlertTriangle,
  Rocket,
  CheckCircle2,
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { useSmoothScroll } from '../context/SmoothScrollContext';

export default function ProjectDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    scrollTo(0, { immediate: true });
  }, [slug, scrollTo]);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-zinc-900 dark:text-white">
          Project Not Found
        </h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          The project case study you requested does not exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </main>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: 'easeOut' }}
      className="bg-[#FAF8F5] py-10 sm:py-16 dark:bg-[#0E1312]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <motion.button
          type="button"
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E7E2DA] bg-white px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-teal-700/50 hover:text-teal-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:text-teal-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </motion.button>

        {/* Project Hero Header */}
        <div className="mt-6 rounded-3xl border border-[#E7E2DA] bg-white p-6 shadow-xs sm:p-9 dark:border-zinc-800 dark:bg-zinc-900/80">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              {project.category} • {project.year}
            </span>
            <span className="rounded-full bg-amber-500/10 px-3 py-1 font-mono text-xs font-semibold text-amber-800 dark:text-amber-300">
              {project.role}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            {project.name}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
            {project.description}
          </p>

          {/* Action Links: Live Link + Client-only GitHub Repo */}
          <div className="mt-6 flex flex-wrap gap-3">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              <ExternalLink className="h-4 w-4" />
              Live Project
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={project.githubClientUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D8D1C7] bg-[#FAF8F5] px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-900"
            >
              <Github className="h-4 w-4" />
              GitHub Repository (Client)
            </motion.a>
          </div>

          {/* Preview Banner */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#E7E2DA] bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950">
            <img
              src={project.image}
              alt={`${project.name} full interface preview`}
              className="max-h-[460px] w-full object-cover"
            />
          </div>
        </div>

        {/* Details Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Tech Stack & Highlights */}
          <div className="space-y-6 lg:col-span-5">
            <section className="rounded-2xl border border-[#E7E2DA] bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/80">
              <div className="flex items-center gap-2 text-teal-800 dark:text-teal-300">
                <Layers className="h-5 w-5" />
                <h2 className="font-display text-lg font-bold">Main Technology Stack</h2>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[#E7E2DA] bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/80">
              <div className="flex items-center gap-2 text-teal-800 dark:text-teal-300">
                <CheckCircle2 className="h-5 w-5" />
                <h2 className="font-display text-lg font-bold">Key Highlights</h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700 dark:bg-teal-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Challenges & Future Improvements */}
          <div className="space-y-6 lg:col-span-7">
            <section className="rounded-2xl border border-[#E7E2DA] bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/80">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                <AlertTriangle className="h-5 w-5" />
                <h2 className="font-display text-lg font-bold">Challenges Faced While Developing</h2>
              </div>
              <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {project.challenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="rounded-xl border border-[#EFEAE2] bg-[#FAF8F5] p-4 dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    {challenge}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-[#E7E2DA] bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/80">
              <div className="flex items-center gap-2 text-teal-800 dark:text-teal-300">
                <Rocket className="h-5 w-5" />
                <h2 className="font-display text-lg font-bold">
                  Potential Improvements & Future Plans
                </h2>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {project.futurePlans.map((plan) => (
                  <li key={plan} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600 dark:bg-amber-400" />
                    <span>{plan}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
