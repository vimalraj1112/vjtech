"use client";

import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
  active: boolean;
  onToggle: () => void;
  full?: boolean;
}

/** Image-only tile; details appear in an overlay on hover (desktop) or tap (touch). */
export default function ProjectCard({ project, index, active, onToggle, full }: ProjectCardProps) {
  return (
    <div
      className={`project-card group relative h-full w-full overflow-hidden cursor-pointer bg-[#111] rounded-none hover:rounded-[50px] transition-[border-radius] duration-500 ${
        full ? "" : "md:w-1/2"
      }`}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
    >
      {project.image ? (
        <>
          {/* Blurred fill so the whole screenshot can sit centred without bars */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-60"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-contain object-center p-3 md:p-5 transition-transform duration-700 group-hover:scale-[1.03] drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
          />
        </>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center font-display uppercase text-5xl text-stroke">
          {project.title}
        </div>
      )}

      {index === 0 && (
        <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#ff3535] text-[10px] font-semibold uppercase tracking-[0.2em]">
          Latest Client
        </span>
      )}

      {/* Overlay */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center bg-black/60 backdrop-blur-[3px] border border-white/40 transition-opacity duration-300 md:group-hover:opacity-100 ${
          active ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none md:pointer-events-auto"
        }`}
      >
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#ff7a59] mb-2">{project.category}</p>
        <h3 className="font-display uppercase text-3xl sm:text-4xl text-white drop-shadow-[0_0_6px_#ff3535] mb-3">
          {project.title}
        </h3>
        <p className="text-sm sm:text-base text-[#e5e5e5] max-w-[85%] mb-5 line-clamp-3">
          {project.description}
        </p>
        <div className="flex flex-wrap justify-center gap-1.5 mb-5 max-w-[85%]">
          {project.technologies.slice(0, 5).map((t) => (
            <span key={t} className="px-2 py-0.5 text-[11px] rounded-full border border-white/25 text-white/80">
              {t}
            </span>
          ))}
        </div>
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 px-5 py-2 text-sm sm:text-base text-white rounded-full bg-[#ff3535]/20 hover:bg-[#ff3535]/40 border border-[#ff3535]/40 shadow-[0_0_12px_rgba(255,140,0,0.7)] hover:scale-105 transition-all duration-300"
          >
            Visit Site <ArrowUpRight className="w-4 h-4" />
          </a>
        ) : (
          <span className="text-xs uppercase tracking-[0.25em] text-white/60">Private · Client Project</span>
        )}
      </div>
    </div>
  );
}
