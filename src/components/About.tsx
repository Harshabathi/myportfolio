/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Layers, Bot, Brain, ShieldAlert } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-12">
          <span className="text-xs font-mono font-bold text-indigo-405 uppercase tracking-widest">
            01 / Background & Core Focus
          </span>
          <h2 className="text-3xl font-serif italic text-white tracking-tight">
            Technical Passion & Systems Development
          </h2>
          <div className="w-12 h-1 bg-indigo-500 rounded mt-1"></div>
        </div>

        <div className="grid md:grid-cols-12 gap-12 items-start">
          
          {/* Technical Passion Left Column */}
          <div className="md:col-span-6 flex flex-col gap-6 text-slate-400 text-sm sm:text-base leading-relaxed">
            <p>
              I am a tech enthusiast and developer undergraduate at the <strong className="text-indigo-400 font-medium">Indian Institute of Technology Patna (IIT Patna)</strong>. I approach technical challenges with software systems thinking, specializing in end-to-end full-stack architectures.
            </p>
            <p>
              My primary specialization centers on the modern <strong className="text-indigo-405 font-medium">MERN stack</strong> (MongoDB, Express.js, React, Node.js). I thrive on developing modular backend server layers, maintaining highly optimized databases, and styling clean, responsive interfaces.
            </p>
            <p>
              Beyond the web stack, I am actively experimenting with and exploring the design of <strong className="text-indigo-400 font-medium">autonomous AI agents</strong>, algorithmic tool integration, and prompt engineering protocols to bring intelligent automation to real-world applications.
            </p>
          </div>

          {/* Specialty Feature Cards Right Column */}
          <div className="md:col-span-6 grid sm:grid-cols-2 gap-4 text-left">
            
            <div className="border border-white/10 p-5 rounded-xl bg-white/5 flex flex-col gap-3">
              <Layers className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-sans font-semibold text-white text-sm">MERN Architecture</h4>
                <p className="text-xs text-slate-400 mt-1">Crafting reliable single page web solutions, database modeling in Mongo, and robust Express routes.</p>
              </div>
            </div>

            <div className="border border-white/10 p-5 rounded-xl bg-white/5 flex flex-col gap-3">
              <Bot className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-sans font-semibold text-white text-sm">AI Agents & Tooling</h4>
                <p className="text-xs text-slate-400 mt-1">Exploring vector search models, agent loops, autonomous workflows, and LLM orchestration.</p>
              </div>
            </div>

            <div className="border border-white/10 p-5 rounded-xl bg-white/5 flex flex-col gap-3">
              <Brain className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-sans font-semibold text-white text-sm">Design Patterns & DSA</h4>
                <p className="text-xs text-slate-400 mt-1">Applying solid object-oriented design and competitive programming logic to runtime routines.</p>
              </div>
            </div>

            <div className="border border-white/10 p-5 rounded-xl bg-white/5 flex flex-col gap-3">
              <ShieldAlert className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-sans font-semibold text-white text-sm">Secure Integrations</h4>
                <p className="text-xs text-slate-400 mt-1">Securing user routes, implementing reliable session authentications, and REST resource integrity.</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
