"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface SectionHeadingProps {
  /** Solid first part of the title, e.g. "Selected" */
  title: string;
  /** Hollow (outlined) second part, e.g. "Work" */
  outline?: string;
  /** Small red label above the title, e.g. "03 — Projects" */
  label?: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

export default function SectionHeading({
  title,
  outline,
  label,
  subtitle,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <motion.div
      className={`mb-14 md:mb-20 ${centered ? "text-center" : "text-left"} ${className}`}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {label && (
        <p
          className={`flex items-center gap-3 text-xs md:text-sm uppercase tracking-[0.35em] text-[#ff3535] mb-4 ${
            centered ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-8 bg-[#ff3535]" />
          {label}
          {centered && <span className="h-px w-8 bg-[#ff3535]" />}
        </p>
      )}
      <h2 className="font-display uppercase text-5xl sm:text-6xl md:text-8xl leading-[0.95]">
        <span className="text-[#f2f2f2]/90">{title}</span>
        {outline && (
          <>
            {" "}
            <span className="text-stroke">{outline}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-muted text-base md:text-lg max-w-2xl ${
            centered ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
