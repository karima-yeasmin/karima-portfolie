import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MessageCircle, Copy, Check, Send, MapPin } from 'lucide-react';
import { contactInfo } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [copiedField, setCopiedField] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 26,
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

  const handleCopy = (label, value) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="border-t border-[#E7E2DA] bg-[#FAF8F5] py-16 sm:py-24 dark:border-zinc-800 dark:bg-[#0E1312]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="contact-reveal max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
            08 / Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Let’s build something meaningful together
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-300">
            Reach out directly via email, phone, WhatsApp, or send a quick note below. {contactInfo.responseNote}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <div className="contact-reveal space-y-4 lg:col-span-5">
            {/* Email */}
            <motion.div
              whileHover={{ y: -2 }}
              className="rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/80"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700/10 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="mt-0.5 block break-all font-display text-sm font-bold text-zinc-900 hover:text-teal-700 sm:text-base dark:text-white dark:hover:text-teal-300"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleCopy('email', contactInfo.email)}
                  aria-label="Copy email address"
                  className="rounded-lg border border-[#E7E2DA] p-2 text-zinc-500 hover:text-teal-700 dark:border-zinc-700 dark:text-zinc-400"
                >
                  {copiedField === 'email' ? <Check className="h-4 w-4 text-teal-600" /> : <Copy className="h-4 w-4" />}
                </motion.button>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div
              whileHover={{ y: -2 }}
              className="rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/80"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Phone Number
                    </p>
                    <a
                      href={`tel:${contactInfo.phone.replace(/[^+\d]/g, '')}`}
                      className="mt-0.5 block font-display text-sm font-bold text-zinc-900 hover:text-teal-700 sm:text-base dark:text-white dark:hover:text-teal-300"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleCopy('phone', contactInfo.phone)}
                  aria-label="Copy phone number"
                  className="rounded-lg border border-[#E7E2DA] p-2 text-zinc-500 hover:text-teal-700 dark:border-zinc-700 dark:text-zinc-400"
                >
                  {copiedField === 'phone' ? <Check className="h-4 w-4 text-teal-600" /> : <Copy className="h-4 w-4" />}
                </motion.button>
              </div>
            </motion.div>

            {/* WhatsApp */}
            <motion.div
              whileHover={{ y: -2 }}
              className="rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/80"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600/10 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      WhatsApp
                    </p>
                    <a
                      href={contactInfo.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 font-display text-sm font-bold text-zinc-900 hover:text-emerald-700 sm:text-base dark:text-white dark:hover:text-emerald-300"
                    >
                      {contactInfo.whatsappDisplay}
                    </a>
                    <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-400">
                      Click number to open WhatsApp chat →
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="flex items-center gap-2 px-1 text-xs text-zinc-500 dark:text-zinc-400">
              <MapPin className="h-4 w-4 text-teal-700 dark:text-teal-400" />
              <span>Based in {contactInfo.location}</span>
            </div>
          </div>

          {/* Direct Message Form */}
          <div className="contact-reveal rounded-2xl border border-[#E7E2DA] bg-white p-6 shadow-2xs sm:p-8 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-900/80">
            <h3 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
              Send a Quick Message
            </h3>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Have a project idea, role, or question? Drop a note right here.
            </p>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  role="status"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mt-5 rounded-xl border border-teal-700/30 bg-teal-700/10 p-4 text-sm font-medium text-teal-900 dark:border-teal-400/30 dark:text-teal-200"
                >
                  Thank you for reaching out! Your message has been prepared—feel free to also ping me directly on WhatsApp or email for an immediate reply.
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormState((s) => ({ ...s, name: e.target.value }));
                    }}
                    placeholder="e.g. Nadia Karim"
                    className="mt-1.5 w-full rounded-xl border border-[#D8D1C7] bg-[#FAF8F5] px-4 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-teal-400"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormState((s) => ({ ...s, email: e.target.value }));
                    }}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#D8D1C7] bg-[#FAF8F5] px-4 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-teal-400"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => {
                    setSubmitted(false);
                    setFormState((s) => ({ ...s, message: e.target.value }));
                  }}
                  placeholder="Tell me a bit about your project, role, or timeline..."
                  className="mt-1.5 w-full rounded-xl border border-[#D8D1C7] bg-[#FAF8F5] px-4 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-teal-400"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                <Send className="h-4 w-4" />
                Send Message
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
