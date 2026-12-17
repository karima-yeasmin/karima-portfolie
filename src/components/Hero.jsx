import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Download,
  Eye,
  MapPin,
  Sparkles,
  Github,
  Linkedin,
  Twitter,
  Facebook,
  ArrowRight,
} from "lucide-react";
import { profile, socials } from "../data/portfolioData";
import { useSmoothScroll } from "../context/SmoothScrollContext";

gsap.registerPlugin(ScrollTrigger);

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Twitter: Twitter,
  Facebook: Facebook,
};

export default function Hero({ onOpenResume }) {
  const heroRef = useRef(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        clearProps: "transform,opacity",
      }).from(
        ".hero-photo-card",
        {
          y: 34,
          scale: 0.96,
          opacity: 0,
          duration: 0.85,
          clearProps: "transform,opacity",
        },
        "-=0.52",
      );

      gsap.to(".hero-photo-parallax", {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-editorial-grid pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Designation, Intro, Resume CTA, Social Links */}
          <div className="lg:col-span-7">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-teal-700/20 bg-teal-700/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-teal-800 dark:border-teal-400/25 dark:bg-teal-400/10 dark:text-teal-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-teal-600 dark:bg-teal-400" />
              {profile.availability}
            </div>

            <p className="hero-stagger mt-5 font-mono text-sm font-medium uppercase tracking-widest text-amber-700 dark:text-amber-400">
              {profile.designation}
            </p>

            <h1 className="hero-stagger mt-2 font-display text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
              Hi, I’m {profile.name}.
              <span className="mt-1 block text-2xl font-bold text-zinc-600 sm:text-3xl dark:text-zinc-300">
                Building  responsive and user-friendly web experiences.
              </span>
            </h1>

            <p className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
              {profile.intro}
            </p>

            <div className="hero-stagger mt-4 flex flex-wrap items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                {profile.tagline}
              </span>
            </div>

            {/* Primary CTAs including Single-Click Resume Download */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 hover:shadow-md dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D8D1C7] bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:border-teal-700/50 hover:text-teal-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-teal-400 dark:hover:text-teal-300"
              >
                <Eye className="h-4 w-4" />
                View Resume
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo("#projects")}
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:text-teal-700 dark:text-zinc-300 dark:hover:text-teal-300"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>

            {/* Social Links */}
            <div className="hero-stagger mt-8 border-t border-[#E7E2DA] pt-6 dark:border-zinc-800">
              <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Connect with me
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {socials.map((item) => {
                  const Icon = socialIcons[item.name];
                  return (
                    <motion.a
                      key={item.name}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${item.name} profile`}
                      className={`inline-flex items-center gap-2 rounded-xl border border-[#E7E2DA] bg-white px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 ${item.colorClass}`}
                    >
                      {Icon && <Icon className="h-4 w-4" />}
                      <span>{item.name}</span>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Professional Photo & Editorial Accent */}
          <div className="lg:col-span-5">
            <div className="hero-photo-parallax relative mx-auto max-w-sm lg:max-w-none">
              <div className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-teal-700/20 via-amber-500/15 to-transparent blur-xl dark:from-teal-500/20 dark:via-amber-400/10" />

              <div className="hero-photo-card relative overflow-hidden rounded-3xl border border-[#E7E2DA] bg-[#F2EDE6] p-3 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-800">
                  <img
                    src={profile.photo}
                    alt={`${profile.name} — ${profile.designation}`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>

                {/* Floating Stat Strip */}
                {/* <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl border border-[#E7E2DA] bg-white p-3 text-center dark:border-zinc-800 dark:bg-zinc-950">
                  <div>
                    <p className="font-display text-lg font-bold text-teal-700 dark:text-teal-400">1+</p>
                    <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">Years Coding</p>
                  </div>
                  <div className="border-x border-[#E7E2DA] dark:border-zinc-800">
                    <p className="font-display text-lg font-bold text-zinc-900 dark:text-white">6+</p>
                    <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">Web Projects</p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-amber-600 dark:text-amber-400">96</p>
                    <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">Lighthouse</p>
                  </div>
                </div> */}

                <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl border border-[#E7E2DA] bg-white p-3 text-center dark:border-zinc-800 dark:bg-zinc-950">
                  <div>
                    <p className="font-display text-sm font-bold">React</p>
                    <p className="text-xs text-zinc-500">UI Development</p>
                  </div>

                  <div className="border-x border-[#E7E2DA]">
                    <p className="font-display text-sm font-bold">JavaScript</p>
                    <p className="text-xs text-zinc-500">Programming</p>
                  </div>

                  <div>
                    <p className="font-display text-sm font-bold">CSS</p>
                    <p className="text-xs text-zinc-500">Styling</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
