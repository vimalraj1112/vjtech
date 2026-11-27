"use client";

import { motion } from "framer-motion";
import { MapPin, Code2, Layers, Rocket, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ProfilePhoto from "./ProfilePhoto";
import RingButton from "./RingButton";
import { fadeInUp, slideInLeft, slideInRight, staggerContainer } from "@/lib/animations";
import { scrollToSection } from "@/lib/utils";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";

const infoRows = [
  { icon: MapPin, label: "Location", value: "Bengaluru, India" },
  { icon: Code2, label: "Role", value: "Software Developer" },
  { icon: Layers, label: "Focus", value: "Full Stack & Backend Development" },
  { icon: Rocket, label: "Now", value: "Building real-world software products" },
];

const stats = [
  { value: `${projects.length}`, label: "Projects built" },
  { value: "2026", label: "In industry since" },
  {
    value: `${skillCategories.reduce((n, c) => n + c.skills.length, 0)}`,
    label: "Technologies",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-36 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading label="01 — About" title="About" outline="Me" />

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">
          {/* Photo */}
          <motion.div
            className="relative mx-auto w-full max-w-sm"
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="absolute -inset-2 md:-inset-3 border border-[#ff3535]/40 rounded-[2rem] translate-x-2 translate-y-2 md:translate-x-4 md:translate-y-4" />
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 bg-card">
              <ProfilePhoto
                className="w-full h-full object-cover object-[center_42%]"
                fallbackClassName="w-full h-full"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 to-transparent">
                <p className="font-display text-3xl uppercase">Vimal</p>
                <p className="text-xs tracking-[0.3em] uppercase text-[#ff3535]">Software Developer</p>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <h3 className="font-display uppercase text-3xl md:text-4xl leading-tight mb-6">
              Building software <span className="text-[#ff3535]">beyond</span> the tutorial.
            </h3>
            <p className="text-muted text-base md:text-lg leading-relaxed mb-8">
              I&apos;m Vimal, a Software Developer based in Bengaluru. I enjoy building
              practical applications that combine clean user experiences with
              reliable backend systems — APIs, real-time apps, databases, scalable
              architectures and modern frontends.
            </p>

            <motion.div
              className="grid sm:grid-cols-2 gap-3 mb-8"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {infoRows.map((row) => (
                <motion.div
                  key={row.label}
                  variants={fadeInUp}
                  className="flex items-center gap-3 p-4 rounded-2xl border border-white/[0.07] bg-white/[0.02]"
                >
                  <row.icon className="w-4 h-4 text-[#ff3535] shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">{row.label}</p>
                    <p className="text-sm">{row.value}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="flex flex-wrap items-center gap-8 mb-10">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-4xl md:text-5xl">{s.value}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">{s.label}</p>
                </div>
              ))}
            </div>

            <RingButton onClick={() => scrollToSection("contact")}>
              Let&apos;s Work Together
              <ArrowUpRight className="w-4 h-4" />
            </RingButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
