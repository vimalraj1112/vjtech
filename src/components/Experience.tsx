"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { experiences, type ExperienceItem } from "@/data/experience";
import { fadeInUp, slideInLeft } from "@/lib/animations";

const CARD_GRADIENT = "linear-gradient(135deg, #a855f7 0%, #ec4899 55%, #ff3535 100%)";

function IdCard({ exp }: { exp: ExperienceItem }) {
  const host = exp.website?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className="id-swing flex flex-col items-center">
      {/* Lanyard strap */}
      <div className="w-5 h-16 bg-gradient-to-b from-[#3a3a3a] to-[#1c1c1c] rounded-b-sm" />

      {/* Card */}
      <div className="relative -mt-2 w-[300px] sm:w-[340px] rounded-[1.6rem] overflow-hidden bg-white text-[#111] shadow-2xl shadow-black/70">
        {/* Gradient swoosh: full band at the top, curving down the right edge */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="idcard-grad" x1="0" y1="0" x2="1" y2="0.6">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="55%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#ff3535" />
            </linearGradient>
          </defs>
          <path d="M0,0 H100 V66 C78,42 40,14 0,7 Z" fill="url(#idcard-grad)" />
        </svg>

        {/* Slot */}
        <div className="relative mx-auto mt-3 w-24 h-4 rounded-full bg-[#1b1b1b]" />

        <div className="relative px-7 pt-4 pb-6 text-center">
          {/* Logo with gradient ring */}
          <div
            className="mx-auto w-36 h-36 sm:w-40 sm:h-40 rounded-full p-[6px]"
            style={{ background: CARD_GRADIENT }}
          >
            <div className="w-full h-full rounded-full bg-white p-1.5 overflow-hidden">
              {exp.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={exp.logo}
                  alt={`${exp.company} logo`}
                  className="w-full h-full object-contain rounded-full"
                />
              ) : (
                <span className="w-full h-full flex items-center justify-center font-display text-4xl">
                  {exp.company[0]}
                </span>
              )}
            </div>
          </div>

          <h3 className="mt-4 font-display uppercase text-[1.75rem] sm:text-3xl leading-tight tracking-wide">
            {exp.company}
          </h3>

          {/* Role pill */}
          <div className="mt-3 rounded-2xl bg-[#ead7fb] px-4 py-2">
            <p className="text-lg leading-snug">{exp.role}</p>
            <p className="text-sm text-[#333]">{exp.period.replace("—", "-")}</p>
          </div>

          <p className="mt-4 text-[13.5px] leading-relaxed text-[#222] text-justify [hyphens:auto]">
            {exp.summary}
          </p>

          {host && (
            <a
              href={exp.website}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-[#7e22ce] hover:text-[#ff3535] transition-colors"
            >
              &quot;www.{host.replace(/^www\./, "")}&quot;
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-36 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="02 — Experience"
          title="Work"
          outline="Experience"
          subtitle="My journey through real companies and real client projects."
        />

        <div className="space-y-20">
          {experiences.map((exp, i) => (
            <div
              key={`${exp.company}-${i}`}
              className="grid lg:grid-cols-[360px_1fr] gap-12 lg:gap-16 items-start"
            >
              <motion.div
                className="mx-auto lg:mx-0"
                variants={slideInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                <IdCard exp={exp} />
              </motion.div>

              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="lg:pt-20"
              >
                <span className="inline-block px-3 py-1 rounded-full border border-[#ff3535]/40 text-[#ff3535] text-xs font-mono mb-4">
                  {exp.period}
                </span>
                <h3 className="font-display uppercase text-4xl md:text-5xl leading-tight">
                  {exp.role}
                </h3>
                <p className="mt-2 text-lg text-[#f2f2f2]/80">
                  {exp.company} <span className="text-muted">· {exp.location}</span>
                </p>

                <ul className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-3">
                  {exp.description.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#ff3535] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs rounded-full border border-white/10 bg-white/[0.03] text-[#f2f2f2]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
