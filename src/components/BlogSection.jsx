import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';
import { blogPosts } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function BlogSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.blog-card', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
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
      id="blog"
      className="border-t border-[#E7E2DA] bg-white py-16 sm:py-24 dark:border-zinc-800 dark:bg-[#121817]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
            07 /  Personal Stories & Hobbies
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
           Little Things I Love
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-300">
             A little space to share my love for travelling, cooking, sketching, and the simple things that make life enjoyable.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <motion.article
              key={post.slug}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="blog-card group flex flex-col rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] p-6 transition-colors hover:border-teal-700/40 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-teal-500/40"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-mono font-medium text-teal-700 dark:text-teal-400">
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime}
                </span>
              </div>

              <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-amber-700 dark:text-amber-400">
                {post.category}
              </p>

              <h3 className="mt-2 font-display text-lg font-bold leading-snug text-zinc-900 group-hover:text-teal-800 dark:text-white dark:group-hover:text-teal-300">
                {post.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {post.excerpt}
              </p>

              <div className="mt-6 border-t border-[#E7E2DA] pt-4 dark:border-zinc-800">
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 transition-colors hover:text-teal-600 dark:text-teal-300 dark:hover:text-teal-200"
                >
                  <BookOpen className="h-4 w-4" />
                  Read Full Story
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
