/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Code2, Globe, Database, Terminal } from "lucide-react";
import { SKILL_GROUPS } from "../data";

export default function Skills() {
  // Map icons to categories
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Languages":
        return <Code2 className="w-5 h-5 text-slate-200 group-hover:text-white" />;
      case "Frameworks & Tools":
        return <Globe className="w-5 h-5 text-slate-200 group-hover:text-white" />;
      case "Databases & Core":
        return <Database className="w-5 h-5 text-slate-200 group-hover:text-white" />;
      default:
        return <Terminal className="w-5 h-5 text-slate-200 group-hover:text-white" />;
    }
  };

  return (
    <section id="skills" className="py-20 bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-12">
          <span className="text-xs font-mono font-bold text-indigo-405 uppercase tracking-widest">
            03 / Technical Competence
          </span>
          <h2 className="text-3xl font-serif italic text-white tracking-tight">
            Categorized Core Competencies
          </h2>
          <div className="w-12 h-1 bg-indigo-500 rounded mt-1"></div>
        </div>

        {/* Bento Layout Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              id={`skills-card-${group.category.toLowerCase().replace(/\s+/g, "-")}`}
              className="group border border-white/10 bg-white/5 p-6 rounded-2xl shadow-xs hover:border-indigo-500/30 hover:bg-neutral-900/50 transition-all duration-300 flex flex-col gap-5"
            >
              <div className="flex items-center gap-3 border-b border-white/5 pb-3">
                <div className="p-2 border border-white/10 rounded-xl bg-white/5 group-hover:bg-indigo-600 transition-colors duration-350">
                  {getCategoryIcon(group.category)}
                </div>
                <h3 className="font-sans font-bold text-white text-sm sm:text-base leading-tight">
                  {group.category}
                </h3>
              </div>

              {/* Skills badge layout inside the category */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-[11px] font-medium text-slate-300 bg-white/5 border border-white/10 hover:border-indigo-400 hover:text-white px-2.5 py-1 rounded transition-colors duration-150"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Technical Highlights Section Footer */}
        <div className="mt-12 border border-white/10 bg-white/5 p-6 rounded-2xl flex flex-col md:flex-row items-center md:items-start justify-between gap-6 backdrop-blur-md">
          <div className="flex flex-col gap-1 text-center md:text-left">
            <h4 className="font-sans font-bold text-white text-sm">Engine & Web stack Integration</h4>
            <p className="text-xs text-slate-450 max-w-xl mt-1 leading-relaxed">
              I specialize in combining full MERN stack solutions with performant low-level systems logic. I write multi-threaded algorithms, handle numerical boundary conditions, and serve results over robust microservice API routers.
            </p>
          </div>
          <div className="flex items-center gap-4 border-l border-white/10 pl-6 shrink-0 h-full">
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-slate-500 uppercase">Primary stack</span>
              <span className="text-sm font-mono font-bold text-indigo-400">C++ / MERN / Socket.io</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
