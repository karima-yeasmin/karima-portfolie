import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { blogPosts, profile } from '../data/portfolioData';
import { useSmoothScroll } from '../context/SmoothScrollContext';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();
  const post = blogPosts.find((item) => item.slug === slug);

  useEffect(() => {
    scrollTo(0, { immediate: true });
  }, [slug, scrollTo]);

  if (!post) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-zinc-900 dark:text-white">
          Story Not Found
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white"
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
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <motion.button
          type="button"
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/', { state: { scrollTo: 'blog' } })}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E7E2DA] bg-white px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-teal-700/50 hover:text-teal-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Stories
        </motion.button>

        <div className="mt-6 rounded-3xl border border-[#E7E2DA] bg-white p-6 shadow-xs sm:p-10 dark:border-zinc-800 dark:bg-zinc-900/80">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            {post.category}
          </p>

          <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight text-zinc-900 sm:text-4xl dark:text-white">
            {post.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-[#E7E2DA] pb-6 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">
              By {profile.name}
            </span>
            <span className="inline-flex items-center gap-1 font-mono">
              <Calendar className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1 font-mono">
              <Clock className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
              {post.readTime}
            </span>
          </div>

          <div className="mt-7 space-y-5 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
            {post.story.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </motion.main>
  );
}
