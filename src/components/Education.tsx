/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GraduationCap, Landmark, Award } from "lucide-react";
import { EDUCATION_DATA } from "../data";

export default function Education() {
  return (
    <section id="education" className="py-20 bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-12">
          <span className="text-xs font-mono font-bold text-indigo-405 uppercase tracking-widest">
            02 / Educational Foundation
          </span>
          <h2 className="text-3xl font-serif italic text-white tracking-tight">
            Academic Background & Milestones
          </h2>
          <div className="w-12 h-1 bg-indigo-500 rounded mt-1"></div>
        </div>

        {/* Timeline Grid Layout */}
        <div className="grid md:grid-cols-12 gap-12 items-start">
          
          {/* Brief Context left column */}
          <div className="md:col-span-5 flex flex-col gap-4 text-slate-400 text-sm leading-relaxed pr-4">
            <h3 className="font-sans font-bold text-white text-lg">
              Cultivating Rigor & Quality
            </h3>
            <p>
              My technical education provides a disciplined framework for analyzing computer systems, algorithmic complexity, and full-stack software development. 
            </p>
            <p>
              By combining high-caliber engineering study at the Indian Institute of Technology Patna with practical, hands-on architectural developments, I design responsive systems characterized by extreme efficiency and optimal schema design.
            </p>
            <div className="mt-4 p-4 border border-indigo-500/10 bg-indigo-500/5 rounded-2xl flex items-start gap-3">
              <Award className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5 animate-pulse" />
              <div>
                <h4 className="font-sans font-semibold text-white text-xs">JEE National Merit</h4>
                <p className="text-[11px] text-slate-400 mt-1">
                  Admitted to IIT Patna after securing an elite national rank in JEE, testing depth in pure math and analytics.
                </p>
              </div>
            </div>
          </div>

          {/* Timeline Details right column */}
          <div className="md:col-span-7 flex flex-col gap-6">
            <h3 className="font-mono text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Formal Education History
            </h3>

            <div className="relative border-l border-white/5 pl-6 ml-3 flex flex-col gap-10">
              
              {/* IIT Patna Item */}
              <div className="relative">
                {/* Dot indicator */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-indigo-550 bg-[#050505] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                </div>
                
                <span className="text-[10px] font-mono font-bold text-indigo-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                  {EDUCATION_DATA[0].duration}
                </span>
                
                <h4 className="font-sans font-bold text-white text-base mt-2 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-slate-400" />
                  {EDUCATION_DATA[0].institution}
                </h4>
                <p className="text-xs font-semibold text-slate-300 mt-0.5">
                  {EDUCATION_DATA[0].degree}
                </p>
                <div className="mt-2 text-xs font-mono font-medium text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1.5 rounded w-fit">
                  {EDUCATION_DATA[0].grade}
                </div>
              </div>

              {/* Sri Chaitanya Junior College Item */}
              <div className="relative">
                {/* Dot indicator */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-white/10 bg-[#050505] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-600"></div>
                </div>
                
                <span className="text-[10px] font-mono text-slate-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                  {EDUCATION_DATA[1].duration}
                </span>
                
                <h4 className="font-sans font-bold text-white text-base mt-2 flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-slate-400" />
                  {EDUCATION_DATA[1].institution}
                </h4>
                <p className="text-xs font-semibold text-slate-300 mt-0.5">
                  {EDUCATION_DATA[1].degree}
                </p>
                <div className="mt-2 text-xs font-mono font-medium text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1.5 rounded w-fit">
                  {EDUCATION_DATA[1].grade}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
