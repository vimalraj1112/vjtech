"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail, Share2, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import SectionHeading from "./SectionHeading";
import ContactForm from "./ContactForm";
import RingButton from "./RingButton";
import { getWhatsAppUrl } from "@/lib/utils";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const EMAIL = "vimalraj07145@gmail.com";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-36 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="06 — Contact"
          title="Let's"
          outline="Connect"
          subtitle="Have an opportunity, a project idea or just want to talk software? Reach out."
        />

        <motion.div
          className="grid lg:grid-cols-[1.4fr_1fr] gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {/* E-mail */}
          <motion.div
            variants={fadeInUp}
            className="rounded-3xl border border-white/[0.08] bg-[#121212] p-7 md:p-10"
          >
            <div className="flex items-center gap-3 mb-2">
              <Mail className="w-5 h-5 text-[#ff3535]" />
              <h3 className="font-display uppercase text-3xl">E-mail</h3>
            </div>
            <p className="text-muted text-sm mb-8">
              Send me a message using the form and I&apos;ll get back to you at{" "}
              <a href={`mailto:${EMAIL}`} className="text-[#f2f2f2] underline decoration-[#ff3535] underline-offset-4">
                {EMAIL}
              </a>
              .
            </p>
            <ContactForm />
          </motion.div>

          <div className="grid gap-6">
            {/* Direct message */}
            <motion.div
              variants={fadeInUp}
              className="rounded-3xl border border-white/[0.08] bg-[#121212] p-7 md:p-8 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-2">
                <MessageCircle className="w-5 h-5 text-emerald-400" />
                <h3 className="font-display uppercase text-3xl">Direct Message</h3>
              </div>
              <p className="text-muted text-sm mb-2">
                Reach out on WhatsApp for quick replies or project discussions.
              </p>
              <p className="font-mono text-lg mb-6">+91 90809 49422</p>
              <div className="mt-auto">
                <RingButton href={getWhatsAppUrl()} external>
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </RingButton>
              </div>
            </motion.div>

            {/* Social */}
            <motion.div
              variants={fadeInUp}
              className="rounded-3xl border border-white/[0.08] bg-[#121212] p-7 md:p-8"
            >
              <div className="flex items-center gap-3 mb-2">
                <Share2 className="w-5 h-5 text-[#3c97ff]" />
                <h3 className="font-display uppercase text-3xl">Social Media</h3>
              </div>
              <p className="text-muted text-sm mb-6">
                Connect with me to follow my latest projects and tech explorations.
              </p>
              <div className="flex flex-col gap-3">
                {[
                  { href: "https://github.com/vimalraj1112", label: "GitHub", sub: "@vimalraj1112", icon: <GithubIcon className="w-5 h-5" /> },
                  { href: "https://linkedin.com", label: "LinkedIn", sub: "Let's connect", icon: <LinkedinIcon className="w-5 h-5" /> },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 rounded-2xl border border-white/[0.07] hover:border-[#ff3535]/50 hover:bg-white/[0.03] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      {s.icon}
                      <span>
                        <span className="block text-sm font-semibold">{s.label}</span>
                        <span className="block text-xs text-muted">{s.sub}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-[#ff3535] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
