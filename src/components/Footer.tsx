/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PERSONAL_INFO } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="portfolio-footer" className="bg-[#050505] text-[#858585] py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Copyright branding */}
          <div className="flex flex-col gap-1 text-center md:text-left">
            <span className="font-sans font-bold text-white text-base">
              Harsha Vardhan Bathi
            </span>
            <p className="text-xs text-slate-500">
              Bachelor of Technology in Mechanical Engineering — Indian Institute of Technology Patna
            </p>
          </div>

          {/* Quick links & references */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono font-medium tracking-wide">
            <a href="#about" className="hover:text-white transition-colors">ABOUT</a>
            <a href="#skills" className="hover:text-white transition-colors">SKILLS</a>
            <a href="#projects" className="hover:text-white transition-colors">PROJECTS</a>
            <a href="#achievements" className="hover:text-white transition-colors">ACHIEVEMENTS</a>
            <a href="#contact" className="hover:text-white transition-colors">CONTACT</a>
          </div>

        </div>

        {/* Footnote */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            © {currentYear} {PERSONAL_INFO.shortName}. All rights reserved.
          </span>
          <span className="font-mono text-[10px] text-slate-500">
            Engineered with React, TypeScript & CSS Grid Spec
          </span>
        </div>
      </div>
    </footer>
  );
}
