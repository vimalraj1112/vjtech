"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { education } from "@/data/education";
import { fadeInUp } from "@/lib/animations";

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-36 relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          label="03 — Education"
          title="My"
          outline="Education"
          subtitle="Continuously learning and evolving with modern technologies."
        />

        <div className="relative">
          {/* Center line on desktop, left line on mobile */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#ff3535] via-[#3c97ff]/50 to-transparent" />

          {education.map((item, i) => {
            const right = i % 2 === 1;
            return (
              <motion.div
                key={item.course}
                className={`relative pl-12 md:pl-0 pb-12 last:pb-0 md:w-1/2 ${
                  right ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"
                }`}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
              >
                {/* Dot */}
                <span
                  className={`absolute top-6 left-4 -translate-x-1/2 w-4 h-4 rounded-full bg-[#0a0a0a] border-2 border-[#ff3535] shadow-[0_0_0_4px_rgba(255,53,53,0.15)] ${
                    right ? "md:left-0" : "md:left-auto md:right-0 md:translate-x-1/2"
                  }`}
                />

                <div className="group rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 md:p-7 hover:border-[#ff3535]/40 transition-colors duration-500">
                  <div className={`flex items-center gap-3 mb-3 ${right ? "" : "md:flex-row-reverse"}`}>
                    <span className="p-2 rounded-xl bg-[#ff3535]/10 text-[#ff3535]">
                      <GraduationCap size={18} />
                    </span>
                    <span className="font-mono text-sm text-muted">{item.year}</span>
                  </div>
                  <h3 className="font-display uppercase text-2xl md:text-3xl leading-tight">
                    {item.course}
                  </h3>
                  <p className="mt-2 text-[#f2f2f2]/80">{item.institution}</p>
                  <div className={`mt-4 flex flex-wrap items-center gap-2 ${right ? "" : "md:justify-end"}`}>
                    <span className="px-3 py-1 rounded-full text-xs border border-white/10 text-muted">
                      {item.board}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#ff3535] text-white">
                      {item.score}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
