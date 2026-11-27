"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skillCategories } from "@/data/skills";
import { fadeInUp, staggerContainer } from "@/lib/animations";

// Logos from the devicon set (MIT licensed), served via jsDelivr.
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";
const logoMap: Record<string, string> = {
  React: `${DEVICON}/react/react-original.svg`,
  JavaScript: `${DEVICON}/javascript/javascript-original.svg`,
  TypeScript: `${DEVICON}/typescript/typescript-original.svg`,
  HTML: `${DEVICON}/html5/html5-original.svg`,
  CSS: `${DEVICON}/css3/css3-original.svg`,
  Python: `${DEVICON}/python/python-original.svg`,
  Django: `${DEVICON}/django/django-plain.svg`,
  FastAPI: `${DEVICON}/fastapi/fastapi-original.svg`,
  "Node.js": `${DEVICON}/nodejs/nodejs-original.svg`,
  Express: `${DEVICON}/express/express-original.svg`,
  PostgreSQL: `${DEVICON}/postgresql/postgresql-original.svg`,
  MySQL: `${DEVICON}/mysql/mysql-original.svg`,
  MongoDB: `${DEVICON}/mongodb/mongodb-original.svg`,
  Redis: `${DEVICON}/redis/redis-original.svg`,
  Git: `${DEVICON}/git/git-original.svg`,
  GitHub: `${DEVICON}/github/github-original.svg`,
  "VS Code": `${DEVICON}/vscode/vscode-original.svg`,
  Postman: `${DEVICON}/postman/postman-original.svg`,
  Vercel: `${DEVICON}/vercel/vercel-original.svg`,
};

// Logos that are black by default and need inverting on a dark background
const invert = new Set(["Express", "GitHub", "Vercel", "Django"]);

const allSkills = skillCategories.flatMap((c) => c.skills.map((s) => s.name));

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-36 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="05 — Skills"
          title="Tech"
          outline="Stack"
          subtitle="Tools and technologies I use to build real-world applications."
        />

        <div className="space-y-12">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <div className="flex items-center gap-4 mb-5">
                <h3 className="font-display uppercase text-2xl tracking-wide">{category.title}</h3>
                <span className="flex-1 h-px bg-white/10" />
                <span className="font-mono text-xs text-muted">
                  {String(category.skills.length).padStart(2, "0")}
                </span>
              </div>

              <motion.div
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
              >
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={fadeInUp}
                    whileHover={{ y: -6 }}
                    className="group relative flex flex-col items-center justify-center gap-3 p-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-[#ff3535]/50 hover:bg-white/[0.04] transition-colors"
                    title={skill.description}
                  >
                    {logoMap[skill.name] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={logoMap[skill.name]}
                        alt=""
                        loading="lazy"
                        className={`w-10 h-10 md:w-12 md:h-12 object-contain grayscale-[40%] group-hover:grayscale-0 transition ${
                          invert.has(skill.name) ? "invert" : ""
                        }`}
                      />
                    ) : (
                      <span className="w-12 h-12 flex items-center justify-center font-display text-2xl text-[#ff3535]">
                        {skill.name[0]}
                      </span>
                    )}
                    <span className="text-sm text-[#f2f2f2]/85">{skill.name}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Scrolling marquee of all skills */}
      <div className="mt-24 border-y border-white/[0.06] py-6 overflow-hidden" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...allSkills, ...allSkills].map((s, i) => (
            <span
              key={i}
              className={`font-display uppercase text-4xl md:text-6xl ${
                i % 2 ? "text-stroke" : "text-[#f2f2f2]/80"
              }`}
            >
              {s} <span className="text-[#ff3535]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
