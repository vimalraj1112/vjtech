"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const DURATION = 2000; // ms to count 0 → 100

function statusFor(p: number) {
  if (p >= 100) return "Ready";
  if (p >= 75) return "Almost there...";
  if (p >= 35) return "Loading assets...";
  return "Initializing...";
}

export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1);
      // ease-out so it slows near 100
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const done = setTimeout(() => setLoading(false), DURATION + 300);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a] px-6"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Name that fills up as it loads */}
          <div className="relative font-display uppercase text-6xl sm:text-8xl md:text-9xl leading-none select-none">
            <span className="text-stroke">Vimal</span>
            <span
              className="absolute inset-0 text-[#f2f2f2]"
              style={{ clipPath: `inset(${100 - progress}% 0 0 0)` }}
              aria-hidden="true"
            >
              Vimal
            </span>
          </div>

          <p className="mt-4 text-xs sm:text-sm tracking-[0.4em] uppercase text-muted">
            Software Developer
          </p>

          {/* Progress bar */}
          <div className="mt-10 w-64 max-w-full">
            <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #ff3535, #3c97ff)",
                }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-xs text-muted">
              <span>{statusFor(progress)}</span>
              <span className="text-[#f2f2f2]">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
