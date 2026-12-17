import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Layers, Server, Wrench } from "lucide-react";
import { skillCategories } from "../data/portfolioData";

const categoryIcons = { frontend: Layers, backend: Server, tools: Wrench };

const shortNames = {
  HTML5: "H5",
  CSS3: "C3",
  "JavaScript (ES6+)": "JS",
  "Next.js": "Nx",
  "Node.js": "Nd",
  PostgreSQL: "Pg",
  Git: "Gt",
  GitHub: "GH",
  Postman: "Pm",
  Vercel: "Vc",
  "VS Code": "VS",
};

// Names not listed above: "Tailwind CSS" -> "TC", "Vite" -> "Vi"
const monogram = (name) => {
  if (shortNames[name]) return shortNames[name];
  const words = name
    .replace(/\(.*?\)/g, "")
    .trim()
    .split(/\s+/);
  return words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2);
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");
  const reduceMotion = useReducedMotion();

  const tabs = [{ id: "all", label: "All Categories" }, ...skillCategories];
  const visible =
    activeTab === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeTab);

  return (
    <section
      id="skills"
      className="border-t border-[#E7E2DA] bg-[#FAF8F5] py-16 sm:py-24 dark:border-zinc-800 dark:bg-[#0E1312]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
          02 / Skills & Stack
        </p>

        <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
          Tools I use to ship resilient products
        </h2>

        <div
          role="group"
          aria-label="Skill categories"
          className="mt-8 flex flex-wrap gap-x-6 border-b border-[#E7E2DA] dark:border-zinc-800"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative py-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-teal-700 dark:text-teal-400"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="skillTabLine"
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-teal-700 dark:bg-teal-400"
                  />
                )}
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeTab}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          className="divide-y divide-[#E7E2DA] dark:divide-zinc-800"
        >
          {visible.map((category) => {
            const Icon = categoryIcons[category.id] || Layers;
            return (
              <div
                key={category.id}
                className="grid gap-8 py-10 lg:grid-cols-[260px_1fr]"
              >
                <div className="self-start lg:sticky lg:top-24">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-700 text-white dark:bg-teal-600">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-zinc-900 dark:text-white">
                    {category.label}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    {category.summary}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-teal-700 dark:text-teal-400">
                    {category.skills.length} technologies
                  </p>
                </div>

                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="group relative overflow-hidden rounded-2xl border border-[#E7E2DA] bg-white p-5 transition-colors hover:border-teal-700/50 dark:border-zinc-800 dark:bg-zinc-900"
                    >
                      <span
                        aria-hidden="true"
                        className="font-display text-4xl font-bold text-teal-700 transition-colors group-hover:text-amber-600 dark:text-teal-400 dark:group-hover:text-amber-400"
                      >
                        {monogram(skill.name)}
                      </span>
                      <h4 className="mt-6 font-display text-sm font-bold text-zinc-900 dark:text-white">
                        {skill.name}
                      </h4>
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                        {skill.tag}
                        {skill.years && (
                          <span className="block">{skill.years}</span>
                        )}
                      </p>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-teal-700 to-amber-600 transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none dark:from-teal-500 dark:to-amber-400"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
