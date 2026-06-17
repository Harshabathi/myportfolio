/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, GraduationCap } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      id="navbar-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-black/60 backdrop-blur-md border-white/5 shadow-lg"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Personal Branding */}
          <a
            id="nav-logo"
            href="#root"
            className="flex items-center gap-2.5 font-sans font-bold text-white tracking-tight text-lg"
          >
            <div className="w-8 h-8 rounded bg-indigo-600 text-white flex items-center justify-center font-semibold text-sm">
              HB
            </div>
            <div className="flex flex-col">
              <span className="leading-tight text-white font-serif italic">Harshabathi</span>
              <span className="text-[10px] font-mono text-indigo-400 tracking-wider flex items-center gap-0.5 font-medium">
                <GraduationCap className="w-3 h-3 text-indigo-400" />
                IIT Patna Undergrad
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8 text-sm font-medium text-slate-400">
              {menuItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors uppercase font-mono tracking-wider text-[11px]"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
            <a
              id="nav-cta-resume"
              href="#contact"
              className="inline-flex items-center gap-1 bg-indigo-650/10 text-indigo-450 border border-indigo-501/30 hover:bg-indigo-600/20 text-white font-mono text-[11px] font-medium tracking-wider uppercase px-4 py-2 rounded-full transition-all shadow-xs cursor-pointer"
            >
              Get In Touch
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Responsive Navigation Drawer */}
      {isOpen && (
        <div
          id="mobile-drawer"
          className="md:hidden bg-[#0a0a0a] border-b border-white/5 animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <div className="px-4 pt-2 pb-6 space-y-3 shadow-lg">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2.5 rounded text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-white uppercase font-mono tracking-wider text-xs"
              >
                {item.name}
              </a>
            ))}
            <div className="pt-2 px-3">
              <a
                id="mobile-nav-cta"
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="w-full text-center inline-flex items-center justify-center gap-1.5 bg-indigo-600 text-white font-mono text-xs font-semibold uppercase px-4 py-3 rounded transition-all shadow-xs cursor-pointer"
              >
                Get In Touch
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
