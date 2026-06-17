/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, Trophy, Code, ArrowUpRight } from "lucide-react";
import { ACHIEVEMENTS_DATA } from "../data";

export default function Achievements() {
  const getAchievementIcon = (title: string) => {
    if (title.includes("Advanced")) {
      return <Award className="w-5 h-5 text-indigo-400 group-hover:text-white" />;
    } else if (title.includes("Main")) {
      return <Trophy className="w-5 h-5 text-indigo-400 group-hover:text-white" />;
    }
    return <Code className="w-5 h-5 text-indigo-400 group-hover:text-white" />;
  };

  return (
    <section id="achievements" className="py-20 bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-12">
          <span className="text-xs font-mono font-bold text-indigo-405 uppercase tracking-widest">
            05 / Accolades & Highlights
          </span>
          <h2 className="text-3xl font-serif italic text-white tracking-tight">
            Academic Rankings & Algorithmic Milestones
          </h2>
          <div className="w-12 h-1 bg-indigo-500 rounded mt-1"></div>
        </div>

        {/* Dynamic Metric Layout Cards */}
        <div className="grid sm:grid-cols-3 gap-6">
          {ACHIEVEMENTS_DATA.map((ach) => (
            <div
              key={ach.title}
              id={`achievement-card-${ach.title.toLowerCase().replace(/\s+/g, "-")}`}
              className="group bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xs hover:border-indigo-500/30 hover:bg-[#121212]/30 transition-all duration-300 flex flex-col gap-4 relative backdrop-blur-md"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 border border-white/10 rounded-xl bg-white/5 group-hover:bg-indigo-600 transition-colors duration-300">
                  {getAchievementIcon(ach.title)}
                </div>
                <span className="text-[10px] font-mono font-bold text-slate-500 bg-white/5 border border-white/10 px-2 py-0.5 rounded uppercase tracking-wider">
                  NATION_MATH_VERIFIED
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-2xl font-mono font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {ach.metric}
                </span>
                <h3 className="font-sans font-bold text-slate-200 text-sm sm:text-base leading-tight">
                  {ach.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {ach.description}
              </p>

              { (ach.title.includes("Practice") || ach.title.includes("Algorithmic") || ach.title.includes("Competitive")) && (
                <div className="mt-2 border-t border-white/5 pt-3 flex items-center">
                  <a
                    id="achievement-codeforces-link"
                    href="https://codeforces.com/profile/harshabathi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-indigo-405 hover:text-indigo-305 group-hover:underline"
                  >
                    View Codeforces Profile
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* JEE Context Box */}
        <div className="mt-8 bg-[#0a0a0a] border border-white/10 p-4 rounded-xl text-xs text-slate-400 leading-relaxed max-w-4xl font-mono">
          <span className="font-bold text-slate-200">Context note on Joint Entrance Examination (JEE):</span> The Indian Institute of Technology Joint Entrance Examination is widely recognized as one of the most rigorous, elite academic entrance tests in the world, evaluating pure analytical, dimensional physics, calculus mechanics, and inorganic chemistry disciplines from millions of competing high school graduates annually.
        </div>

      </div>
    </section>
  );
}
