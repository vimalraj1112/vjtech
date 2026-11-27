"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import RingButton from "./RingButton";
import { GithubIcon } from "./SocialIcons";
import { projects, type Project } from "@/data/projects";
import { fadeInUp } from "@/lib/animations";

// Pair projects two per row
const rows: Project[][] = [];
for (let i = 0; i < projects.length; i += 2) rows.push(projects.slice(i, i + 2));

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return mobile;
}

/** A row that grows from a thin strip to full height as it scrolls into view. */
function ProjectRow({
  items,
  rowIndex,
  activeId,
  setActiveId,
  mobile,
}: {
  items: Project[];
  rowIndex: number;
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  mobile: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 35%"] });
  const full = mobile ? (items.length === 1 ? 300 : 560) : 420;
  // Function form keeps this on the JS thread (see Hero for why)
  const height = useTransform(scrollYProgress, (p) => 40 + (full - 40) * Math.min(1, Math.max(0, p)));

  return (
    <motion.div
      ref={ref}
      style={{ height }}
      className="project-row w-full flex flex-col md:flex-row gap-4 mb-4 overflow-hidden"
    >
      {items.map((project, i) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={rowIndex * 2 + i}
          full={items.length === 1}
          active={activeId === project.id}
          onToggle={() => setActiveId(activeId === project.id ? null : project.id)}
        />
      ))}
    </motion.div>
  );
}

export default function Projects() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const mobile = useIsMobile();

  // Tap outside a card closes its overlay
  useEffect(() => {
    if (!activeId) return;
    const close = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest(".project-card")) setActiveId(null);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [activeId]);

  return (
    <section id="projects" className="min-h-screen w-full relative py-24 md:py-32">
      {/* Heading */}
      <motion.div
        className="text-center mb-16 md:mb-20 px-6"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <p className="flex items-center justify-center gap-3 text-xs md:text-sm uppercase tracking-[0.35em] text-[#ff3535] mb-4">
          <span className="h-px w-8 bg-[#ff3535]" />
          04 — Works
          <span className="h-px w-8 bg-[#ff3535]" />
        </p>
        <h2 className="font-display uppercase text-5xl sm:text-6xl md:text-8xl leading-[0.95]">
          <span className="text-[#f2f2f2]/90">My Recent </span>
          <span className="bg-gradient-to-br from-[#3c97ff] via-[#a855f7] to-[#ff3535] bg-clip-text text-transparent">
            Works
          </span>
        </h2>
        <p className="mt-5 text-muted text-base md:text-lg max-w-2xl mx-auto">
          Showcasing real-world projects — client websites, business platforms and products.
          <span className="hidden md:inline"> Hover a project to see details.</span>
          <span className="md:hidden"> Tap a project to see details.</span>
        </p>
      </motion.div>

      {/* Full-width rows */}
      <div className="project-container w-full">
        {rows.map((items, i) => (
          <ProjectRow
            key={i}
            items={items}
            rowIndex={i}
            activeId={activeId}
            setActiveId={setActiveId}
            mobile={mobile}
          />
        ))}
      </div>

      {/* GitHub CTA */}
      <motion.div
        className="mt-14 px-6 flex flex-col items-center text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-muted text-sm md:text-lg max-w-3xl leading-relaxed mb-6">
          Discover more projects, experiments and code on GitHub — built with curiosity across
          React, Node.js, Django and more.
        </p>
        <RingButton href="https://github.com/vimalraj1112" external>
          <GithubIcon className="w-4 h-4" />
          View on GitHub
          <ArrowUpRight className="w-4 h-4" />
        </RingButton>
      </motion.div>
    </section>
  );
}
