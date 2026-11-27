"use client";

import { MessageCircle, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { navLinks } from "./Navbar";
import { scrollToSection, getWhatsAppUrl } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] pt-20 pb-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#ff3535] mb-4">Got a project?</p>
            <button
              onClick={() => scrollToSection("contact")}
              className="font-display uppercase text-5xl md:text-7xl leading-[0.95] text-left cursor-pointer group"
            >
              Let&apos;s build <br />
              <span className="text-stroke group-hover:text-[#ff3535] group-hover:[-webkit-text-stroke-color:#ff3535] transition-colors">
                something great.
              </span>
            </button>
          </div>

          <div className="flex items-center gap-3">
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
                className="p-3 rounded-full border border-white/15 text-[#f2f2f2]/70 hover:text-white hover:border-[#ff3535] hover:bg-[#ff3535] transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-sm uppercase tracking-[0.15em] text-muted hover:text-white transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Vimal · Designed &amp; built with Next.js
          </p>
          <button
            onClick={() => scrollToSection("home")}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted hover:text-[#ff3535] transition-colors cursor-pointer"
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Giant name watermark */}
      <p
        className="pointer-events-none select-none font-display uppercase text-[24vw] leading-none text-center text-white/[0.03] mt-10 -mb-[6vw]"
        aria-hidden="true"
      >
        Vimal
      </p>
    </footer>
  );
}
