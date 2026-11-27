"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, MessageCircle } from "lucide-react";
import RingButton from "./RingButton";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { scrollToSection, getWhatsAppUrl } from "@/lib/utils";

const INTRO_DELAY = 2.4; // wait for the page loader

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // The section is 200vh tall; the inner frame sticks while the
  // media strip slides from the video (left) to the photo (right).
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const stripX = useTransform(scrollYProgress, [0, 1], ["0vw", "-100vw"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  // Fade the headline out so the photo poster reads cleanly
  // Function form on purpose: the array form gets offloaded to a native
  // ScrollTimeline that ignores our target offsets and mis-maps opacity.
  const textOpacity = useTransform(scrollYProgress, (p) =>
    Math.min(1, Math.max(0, (0.65 - p) / 0.35))
  );
  // Don't let the faded-out buttons catch clicks over the photo poster
  const textPointer = useTransform(textOpacity, (o) => (o < 0.05 ? "none" : "auto"));
  // Poster parallax: name rises slightly, photo rises a bit more
  const nameY = useTransform(scrollYProgress, [0.4, 1], ["8%", "0%"]);
  const photoY = useTransform(scrollYProgress, [0.4, 1], ["10%", "0%"]);

  return (
    <section ref={sectionRef} id="home" className="relative h-[200vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* ── Sliding media strip ── */}
        <motion.div className="absolute inset-0 flex w-[200vw]" style={{ x: stripX }}>
          {/* Panel 1: video */}
          <div className="relative w-screen h-full overflow-hidden">
            <motion.video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/images/hero-boat-poster.jpg"
              className="absolute inset-0 w-full h-full object-cover bg-black"
              style={{ scale: videoScale }}
            >
              {/* Footage: "Drone footage of a motorboat leaving a water trail"
                  by Mikhail Nilov, Pexels (free licence) */}
              <source src="/hero-boat.mp4" type="video/mp4" />
            </motion.video>
            <div className="absolute inset-0 bg-black/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/40" />
          </div>

          {/* Panel 2: photo poster — giant name behind a cut-out of Vimal */}
          <div className="relative w-screen h-full overflow-hidden bg-[#0a0a0a]">
            {/* Warm glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,#3a1010_0%,#160707_45%,#0a0a0a_80%)]" />

            {/* Giant name (behind the person) */}
            <motion.div
              className="absolute inset-x-0 top-[16%] md:top-[19vh] flex justify-center select-none"
              style={{ y: nameY }}
              aria-hidden="true"
            >
              <div className="relative font-display uppercase leading-[0.8] text-[34vw] md:text-[min(24vw,40vh)]">
                {/* Outlined echo, offset down */}
                <span className="absolute left-0 top-[0.12em] text-stroke opacity-60">Vimal</span>
                <span className="relative text-[#f2f2f2]">Vimal</span>
              </div>
            </motion.div>

            {/* Cut-out photo */}
            <motion.img
              src="/images/vimal-cutout.webp"
              alt="Vimal"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[72vh] md:h-[86vh] w-auto max-w-none drop-shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
              style={{ y: photoY }}
            />

            {/* Handwritten accent (in front) */}
            <p className="absolute left-[6%] md:left-[22%] top-[10%] md:top-[13vh] -rotate-[10deg] text-[#ff3535] text-5xl md:text-7xl [font-family:var(--font-script)] select-none">
              software developer
            </p>

            {/* Corner labels */}
            <div className="absolute bottom-10 left-6 sm:left-24 text-left">
              <p className="font-display uppercase text-xl md:text-2xl leading-tight">
                Full Stack<br />Developer
              </p>
            </div>
            <div className="absolute bottom-28 right-6 md:right-10 text-right">
              <p className="font-display text-xl md:text-2xl">2026 — Present</p>
              <p className="text-sm text-[#f2f2f2]/70">@vimalraj1112</p>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
          </div>
        </motion.div>

        {/* ── Text overlay (stays put while media slides) ── */}
        <motion.div
          className="relative z-10 h-full flex items-center justify-center px-6 pt-20 pb-24"
          style={{ y: textY, opacity: textOpacity, pointerEvents: textPointer }}
        >
          <div className="w-full max-w-6xl text-center">
            <div className="overflow-hidden">
              <motion.h1
                className="font-display uppercase text-[clamp(3.5rem,min(15vw,19vh),11rem)] leading-[0.9] text-[#f2f2f2]/85"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: INTRO_DELAY + 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                Full Stack.
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                className="font-display uppercase text-[clamp(3rem,min(12.5vw,15.5vh),9rem)] leading-[0.95] text-stroke"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: INTRO_DELAY + 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                Developer.
              </motion.h2>
            </div>

            <motion.p
              className="mt-[clamp(1rem,3vh,2rem)] mx-auto max-w-2xl text-sm sm:text-base md:text-lg text-[#f2f2f2]/80 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: INTRO_DELAY + 0.5, duration: 0.6 }}
            >
              Hi, I&apos;m <span className="text-[#ff3535] font-semibold">Vimal</span> — I design and
              build modern web applications, REST APIs, real-time systems and business
              platforms, from clean interfaces to reliable, scalable backends.
            </motion.p>

            <motion.div
              className="mt-[clamp(1.25rem,4vh,2.5rem)] flex flex-wrap items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: INTRO_DELAY + 0.65, duration: 0.6 }}
            >
              <RingButton onClick={() => scrollToSection("projects")}>
                View My Work
                <ArrowUpRight className="w-4 h-4" />
              </RingButton>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/25 text-sm font-semibold text-[#f2f2f2] hover:bg-white hover:text-black transition-colors duration-300"
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* Socials — bottom left */}
        <motion.div
          className="absolute bottom-8 left-6 md:left-10 z-10 hidden sm:flex flex-col gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: INTRO_DELAY + 0.9 }}
        >
          {[
            { href: "https://github.com/vimalraj1112", label: "GitHub", icon: <GithubIcon className="w-4 h-4" /> },
            { href: "https://linkedin.com", label: "LinkedIn", icon: <LinkedinIcon className="w-4 h-4" /> },
            { href: getWhatsAppUrl(), label: "WhatsApp", icon: <MessageCircle className="w-4 h-4" /> },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="p-2.5 rounded-full border border-white/15 text-[#f2f2f2]/70 hover:text-white hover:border-[#ff3535] transition-colors"
            >
              {s.icon}
            </a>
          ))}
        </motion.div>

        {/* Scroll cue — bottom center */}
        <motion.button
          onClick={() => scrollToSection("about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: INTRO_DELAY + 1 }}
          aria-label="Scroll to About"
        >
          <span className="text-[10px] tracking-[0.35em] uppercase text-[#f2f2f2]/60">Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4 text-[#ff3535]" />
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
}
