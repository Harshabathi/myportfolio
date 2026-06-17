/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Github, ExternalLink, Code2, Cpu, MessageSquare, Compass, PlayCircle } from "lucide-react";
import { PROJECTS_DATA } from "../data";
import HeatSimulation from "./HeatSimulation";

export default function Projects() {
  const [activeTab, setActiveTab] = useState<"projects" | "simulation">("projects");

  // Get matching icons for projects to present them beautifully
  const getProjectIcon = (id: string) => {
    switch (id) {
      case "aid-connect":
        return <MessageSquare className="w-5 h-5 text-indigo-400 group-hover:text-white" />;
      case "wander-lust":
        return <Compass className="w-5 h-5 text-indigo-400 group-hover:text-white" />;
      default:
        return <Cpu className="w-5 h-5 text-indigo-400 group-hover:text-white" />;
    }
  };

  return (
    <section id="projects" className="py-20 bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono font-bold text-indigo-405 uppercase tracking-widest">
              04 / Selected Case Studies
            </span>
            <h2 className="text-3xl font-serif italic text-white tracking-tight">
              Selected Engineering Projects
            </h2>
            <div className="w-12 h-1 bg-indigo-500 rounded mt-1"></div>
          </div>

          {/* Quick switcher to easily toggle between projects review and heat simulation workspace */}
          <div className="flex items-center gap-1.5 bg-white/5 p-1 px-1 border border-white/10 rounded-full self-start backdrop-blur-md">
            <button
              id="projects-tab-list"
              onClick={() => setActiveTab("projects")}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide transition-all cursor-pointer ${
                activeTab === "projects"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              All Projects
            </button>
            <button
              id="projects-tab-simulation"
              onClick={() => setActiveTab("simulation")}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "simulation"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <PlayCircle className="w-3.5 h-3.5 text-white" />
              Live PDE Solver
            </button>
          </div>
        </div>

        {activeTab === "projects" ? (
          /* Normal List / Card of actual project details */
          <div className="flex flex-col gap-12">
            {PROJECTS_DATA.map((proj) => {
              const isHeatEngine = proj.id === "heat-conduction";

              return (
                <div
                  key={proj.id}
                  id={`project-card-${proj.id}`}
                  className="group grid lg:grid-cols-12 gap-8 items-start border border-white/10 p-6 sm:p-8 rounded-2xl bg-white/5 hover:border-indigo-500/30 hover:bg-neutral-900/30 transition-all duration-300"
                >
                  {/* Left Specs Panel */}
                  <div className="lg:col-span-4 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 border border-white/10 rounded-xl bg-white/5 group-hover:bg-indigo-600 transition-all duration-350 shrink-0">
                        {getProjectIcon(proj.id)}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-mono text-indigo-400 uppercase font-bold">{proj.duration}</span>
                        <h3 className="font-serif italic text-white text-lg leading-tight uppercase group-hover:text-indigo-400 transition-colors">
                          {proj.title}
                        </h3>
                      </div>
                    </div>

                    <p className="font-sans text-xs text-slate-400 leading-normal italic">
                      {proj.subtitle}
                    </p>

                    {/* Tech badging */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {proj.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] text-slate-300 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Call to Actions for repositories */}
                    <div className="flex flex-wrap items-center gap-3 mt-4 border-t border-white/5 pt-4 text-xs font-mono">
                      <a
                        id={`project-${proj.id}-git`}
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <Github className="w-4 h-4 text-indigo-400" />
                        Code Repository
                      </a>
                      {isHeatEngine ? (
                        <button
                          id="btn-trigger-inline-simulator"
                          onClick={() => setActiveTab("simulation")}
                          className="inline-flex items-center gap-1 font-medium text-indigo-400 hover:text-indigo-300 cursor-pointer"
                        >
                          <PlayCircle className="w-4 h-4" />
                          Launch Live PDE Solver
                        </button>
                      ) : (
                        <a
                          id={`project-${proj.id}-live`}
                          href={proj.liveUrl}
                          className="inline-flex items-center gap-1.5 font-medium text-slate-400 hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-4 h-4 text-indigo-400" />
                          Live Demo Setup
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Accomplishments Panel */}
                  <div className="lg:col-span-8 border-l border-white/5 pl-4 lg:pl-8 flex flex-col gap-3">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">
                      Key Engineering Outcomes
                    </span>
                    <ul className="flex flex-col gap-3.5 text-sm text-slate-300 leading-relaxed list-disc list-inside">
                      {proj.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="relative pl-1 marker:text-indigo-500/50">
                          <span className="text-slate-300">{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Integrated visual preview block for Heat Conduction Engine */}
                    {isHeatEngine && (
                      <div className="mt-4 p-4 border border-indigo-500/20 bg-indigo-500/5 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="text-left">
                          <h4 className="text-xs font-sans font-bold text-white">Virtual Numerical PDE Solver</h4>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                            Instead of static text, I built a JavaScript finite-difference numerical simulator right inside this portfolio to represent the computational logic of the 2D Heat Engine!
                          </p>
                        </div>
                        <button
                          id="btn-embed-simulation-trigger"
                          onClick={() => setActiveTab("simulation")}
                          className="whitespace-nowrap inline-flex items-center gap-1.5 bg-indigo-650 text-white font-mono text-[10px] font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full shadow-xs hover:bg-indigo-750 transition-colors cursor-pointer"
                        >
                          Launch Simulation Workspace
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Live Interactive Simulation Workspace */
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="border border-white/10 bg-white/5 p-6 rounded-2xl flex flex-col gap-4 backdrop-blur-md">
                <span className="text-xs font-mono font-bold text-indigo-405 uppercase">Project Demonstration</span>
                <h3 className="font-sans font-bold text-white text-lg">2D Steady-State Thermal Conduction Solver</h3>
                
                <p className="text-xs text-slate-300 leading-relaxed">
                  In solid state materials, thermal transfer without convection behaves according to Laplace's Equation (∂²T/∂x² + ∂²T/∂y² = 0). To evaluate conditions on a solid plate, we discretize values using a numerical grid.
                </p>

                <div className="flex flex-col gap-3 font-mono text-xs text-slate-300 bg-black/40 p-4 border border-white/10 rounded-xl">
                  <div className="font-bold border-b border-white/5 pb-1 uppercase tracking-wider text-[10px] text-slate-500">Mathematical formulation</div>
                  <div className="flex justify-between py-1 border-b border-white/[0.03]">
                    <span>Scheme:</span>
                    <span className="text-white">Finite Difference (FDM)</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/[0.03]">
                    <span>Algorithm:</span>
                    <span className="text-white">Jacobi Convergence</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Discretized Formula:</span>
                    <span className="text-indigo-400 font-semibold text-right">T[i,j] = (T_L + T_R + T_T + T_B) / 4</span>
                  </div>
                </div>

                <div className="text-xs text-slate-400 leading-normal">
                  <strong className="text-white">How to use:</strong> Adjust the boundaries using the temperature sliders, or click individual cells on the 15×15 matrix to act as continuous heat nodes (representing concentrated heat seeds). Click <span className="font-semibold text-white">"Start Iterations"</span> to execute the relaxation algorithms live.
                </div>

                <button
                  id="btn-simulation-back-to-list"
                  onClick={() => setActiveTab("projects")}
                  className="mt-2 text-center border border-white/10 text-slate-300 hover:text-white hover:border-white/35 bg-white/5 text-xs font-mono font-bold uppercase tracking-wider py-2.5 rounded-full transition-all cursor-pointer"
                >
                  Return to Project Review
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeatSimulation />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
