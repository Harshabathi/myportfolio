/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div id="portfolio-root" className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-indigo-950 selection:text-indigo-200 scroll-smooth">
      {/* Structural Minimalist Header Navbar */}
      <Navbar />

      {/* Main Container Layout */}
      <main id="portfolio-main-content">
        {/* Hero Landing */}
        <Hero />

        {/* Technical Background and Bio Synthesis */}
        <About />

        {/* Formal Education Highlights */}
        <Education />

        {/* Core Technical Skillset Badging */}
        <Skills />

        {/* Selected Project Case Studies with Integrated Interactive PDE Solver */}
        <Projects />

        {/* Rankings, Examinations & competitive programming stats */}
        <Achievements />

        {/* Direct Secure Contact Inbox Form */}
        <Contact />
      </main>

      {/* Clean Formal Footer */}
      <Footer />
    </div>
  );
}
