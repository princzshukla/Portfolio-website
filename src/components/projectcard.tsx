import React from "react";
import type { Project } from "../types.ts";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative">
      {/* Hover Glow Background - Animates in smoothly */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500 ease-out"></div>

      {/* Main Card Container */}
      <div
        className="relative glass-card rounded-2xl overflow-hidden border border-slate-800 flex flex-col h-full 
                      bg-slate-950/40 hover:bg-slate-900/60 
                      transition-all duration-500 ease-out transform group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-indigo-500/10"
      >
        <div className="relative h-56 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
          />
          {/* Subtle overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>

          <div className="absolute bottom-4 left-4 transform transition-transform duration-500 group-hover:translate-x-1">
            <span className="bg-indigo-600/90 backdrop-blur-md text-[10px] uppercase font-black px-3 py-1 rounded-lg text-white tracking-widest shadow-lg border border-white/10">
              {project.category}
            </span>
          </div>
        </div>

        <div className="p-8 flex flex-col flex-1">
          <h3 className="text-2xl font-bold mb-4 group-hover:text-indigo-400 transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-1 group-hover:text-slate-300 transition-colors duration-300">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-8 transform transition-transform duration-500 group-hover:translate-y-[-2px]">
            {project.tech.map((t, i) => (
              <span
                key={i}
                className="text-[10px] font-bold bg-slate-800/50 text-slate-300 border border-slate-700/50 px-2 py-1 rounded-md uppercase tracking-tighter hover:border-indigo-500/50 hover:text-indigo-300 transition-all duration-300"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-auto overflow-hidden">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 text-sm font-bold text-white hover:text-indigo-400 transition-all duration-300"
            >
              <span className="relative">
                Explore Repo
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-indigo-500 transition-all duration-300 group-hover/link:w-full"></span>
              </span>
              <i className="fa-solid fa-arrow-right text-xs transition-transform duration-300 group-hover/link:translate-x-2"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
