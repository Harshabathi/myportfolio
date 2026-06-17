/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Github, Linkedin, Mail, PhoneCall, GraduationCap } from "lucide-react";
import { PERSONAL_INFO } from "../data";
import profileImg from "../profile.jpg";

export default function Hero() {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen pt-24 pb-16 flex items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Structural Minimalist Grid lines to create a formal engineering blueprint backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-50">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }} />
        <div className="absolute top-1/4 left-0 right-0 h-[1px] bg-white/[0.03]" />
        <div className="absolute top-2/3 left-0 right-0 h-[1px] bg-white/[0.03]" />
        <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-white/[0.03]" />
        <div className="absolute left-3/4 top-0 bottom-0 w-[1px] bg-white/[0.03]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center md:text-left">
        <div className="grid md:grid-cols-12 gap-12 items-center">

          {/* Tagline & Call To Action Column */}
          <div className="md:col-span-8 flex flex-col gap-6 md:pr-8">

            {/* IIT Patna Academic Badge */}
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full w-fit mx-auto md:mx-0 shadow-2xs">
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              <span className="text-[11px] font-mono font-medium text-slate-350 tracking-wide uppercase">
                IIT Patna Undergrad • MERN Stack Specialist
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif italic text-white tracking-tight leading-[1.1]">
                Harsha Vardhan <span className="font-sans not-italic font-bold text-indigo-400">Bathi</span>
              </h1>
              <p className="font-mono text-xs sm:text-sm text-indigo-400 font-semibold tracking-wider uppercase">
                MERN Stack Developer & Tech Enthusiast
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
              {PERSONAL_INFO.bio}
            </p>

            {/* Quick Contact Ribbons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-mono text-slate-400">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                {PERSONAL_INFO.email}
              </a>
              <span className="text-white/10 hidden sm:inline">|</span>
              <a href={`tel:${PERSONAL_INFO.phone}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
                <PhoneCall className="w-3.5 h-3.5 text-indigo-405" />
                +91 {PERSONAL_INFO.phone}
              </a>
              <span className="text-white/10 hidden sm:inline">|</span>
              <span className="text-slate-400">Patna, Bihar, India</span>
            </div>

            {/* Call To Actions */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
              <a
                id="btn-hero-work"
                href="#projects"
                className="inline-flex items-center gap-2 bg-white text-black hover:bg-slate-200 font-mono text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full shadow-lg shadow-white/5 transition-all cursor-pointer"
              >
                View Selected Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                id="btn-hero-contact"
                href="#contact"
                className="inline-flex items-center gap-2 border border-white/20 bg-transparent hover:bg-white/5 text-white font-mono text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full transition-all cursor-pointer"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Minimalist Profile portrait framing */}
          <div className="md:col-span-4 flex flex-col items-center justify-center">
            <div className="relative group w-full max-w-[325px] aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-white/5 shadow-2xl backdrop-blur-md">
              <img
                src={profileImg}
                alt="Harsha Vardhan Bathi - Portfolio Headshot"
                className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 inline-block animate-pulse"></span>
                    Portfolio Space
                  </span>
                  <span className="text-[9px] font-mono text-slate-500">v1.2</span>
                </div>
                <div className="text-xs font-semibold text-white font-serif italic">
                  ..
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
