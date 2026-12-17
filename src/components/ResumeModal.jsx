
import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Download,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Wrench,
  FolderGit2,
  UserRound,
  Languages,
  Github,
  ExternalLink,
} from 'lucide-react';

import {
  profile,
  contactInfo,
  education,
  skillCategories,
  projects,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKey);

    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            data-lenis-prevent
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E7E2DA] bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E7E2DA] bg-[#FAF8F5] px-5 py-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-lg font-bold text-zinc-900 dark:text-white"
                >
                  Resume Preview — {profile.name}
                </h2>

                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Junior Frontend Developer
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeFileName}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#778873] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#647660]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E7E2DA] text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Resume Content */}
            <div className="space-y-6 overflow-y-auto p-6 text-sm text-zinc-700 dark:text-zinc-300 sm:p-8">

              {/* Personal Information */}
              <div className="border-b border-zinc-200 pb-5 dark:border-zinc-800">
                <h3 className="font-display text-2xl font-extrabold text-zinc-900 dark:text-white">
                  {profile.name}
                </h3>

                <p className="mt-1 font-semibold text-[#778873]">
                  Junior Frontend Developer
                </p>

                <div className="mt-3 flex flex-wrap gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5" />
                    {contactInfo.email}
                  </span>

                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5" />
                    {contactInfo.phone}
                  </span>

                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {contactInfo.location}
                  </span>
                </div>
              </div>

              {/* Professional Summary */}
              <section>
                <h4 className="mb-2 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                  <UserRound className="h-4 w-4 text-[#778873]" />
                  Professional Summary
                </h4>

                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {profile.intro}
                </p>
              </section>

              {/* Projects */}
              <section>
                <h4 className="mb-3 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                  <FolderGit2 className="h-4 w-4 text-[#778873]" />
                  Projects
                </h4>

                <div className="space-y-4">
                  {projects.map((project) => (
                    <div
                      key={project.slug}
                      className="border-b border-zinc-100 pb-3 last:border-0 dark:border-zinc-800"
                    >
                      <h5 className="font-semibold text-zinc-900 dark:text-white">
                        {project.name}
                      </h5>

                      <p className="mt-1 text-[11px] text-[#778873]">
                        {project.techStack?.join(' • ')}
                      </p>

                      <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {project.shortSummary || project.description}
                      </p>

                      {project.highlights?.length > 0 && (
                        <ul className="mt-2 list-disc space-y-1 pl-4 text-xs">
                          {project.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-2 flex flex-wrap gap-4 text-xs">
                        {project.githubClientUrl && (
                          <a
                            href={project.githubClientUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#778873] hover:underline"
                          >
                            <Github className="h-3 w-3" />
                            GitHub
                          </a>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#778873] hover:underline"
                          >
                            <ExternalLink className="h-3 w-3" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section>
                <h4 className="mb-3 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                  <GraduationCap className="h-4 w-4 text-[#778873]" />
                  Education
                </h4>

                {education.map((edu) => (
                  <div key={edu.degree} className="mb-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-zinc-900 dark:text-white">
                        {edu.degree}
                      </p>

                      <span className="font-mono text-xs text-zinc-500">
                        {edu.period}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {edu.institution} • {edu.grade}
                    </p>
                  </div>
                ))}
              </section>

              {/* Technical Skills */}
              <section>
                <h4 className="mb-3 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                  <Wrench className="h-4 w-4 text-[#778873]" />
                  Technical Skills
                </h4>

                <div className="grid gap-2 sm:grid-cols-3">
                  {skillCategories.map((cat) => (
                    <div
                      key={cat.id}
                      className="rounded-xl border border-zinc-200 p-3 dark:border-zinc-800"
                    >
                      <p className="text-xs font-semibold text-zinc-900 dark:text-white">
                        {cat.label}
                      </p>

                      <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                        {cat.skills.map((skill) => skill.name).join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Languages */}
              <section>
                <h4 className="mb-2 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                  <Languages className="h-4 w-4 text-[#778873]" />
                  Languages
                </h4>

                <p className="text-xs text-zinc-600 dark:text-zinc-300">
                  Bengali: Native • English: Basic
                </p>
              </section>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
