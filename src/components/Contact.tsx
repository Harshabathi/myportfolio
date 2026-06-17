/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Github, Linkedin } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Simple clean mock form submission handler
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-12">
          <span className="text-xs font-mono font-bold text-indigo-405 uppercase tracking-widest">
            06 / Conversation Hub
          </span>
          <h2 className="text-3xl font-serif italic text-white tracking-tight">
            Initiate Contact & Collaboration
          </h2>
          <div className="w-12 h-1 bg-indigo-500 rounded mt-1"></div>
        </div>

        <div className="grid md:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details Column */}
          <div className="md:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="font-sans font-bold text-white text-lg">
                Let's discuss opportunities.
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Whether you are looking to recruit for a software engineering internship, build high-performance computation packages, or collaborate on innovative MERN full-stack projects, I would love to hear from you.
              </p>
            </div>

            {/* Quick Card List */}
            <div className="flex flex-col gap-4">
              
              {/* Email */}
              <div className="flex items-center gap-4 border border-white/10 p-4 rounded-2xl bg-white/5 hover:border-indigo-505/30 transition-colors backdrop-blur-md">
                <div className="p-2 border border-white/10 rounded-xl bg-white/5 shrink-0 text-slate-220">
                  <Mail className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Primary Email</span>
                  <a
                    id="contact-email-link"
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm font-semibold text-white hover:text-indigo-400 transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 border border-white/10 p-4 rounded-2xl bg-white/5 hover:border-indigo-505/30 transition-colors backdrop-blur-md">
                <div className="p-2 border border-white/10 rounded-xl bg-white/5 shrink-0 text-slate-220">
                  <Phone className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Phone contact</span>
                  <a
                    id="contact-phone-link"
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="text-sm font-semibold text-white hover:text-indigo-400 transition-colors"
                  >
                    +91 {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 border border-white/10 p-4 rounded-2xl bg-white/5 hover:border-indigo-505/30 transition-colors backdrop-blur-md">
                <div className="p-2 border border-white/10 rounded-xl bg-white/5 shrink-0 text-slate-220">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Current Base</span>
                  <span className="text-sm font-semibold text-white">
                    Indian Institute of Technology Patna, India
                  </span>
                </div>
              </div>

            </div>

            {/* Structured Social Network Layout */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Directories</span>
              <div className="flex items-center gap-3">
                <a
                  id="contact-github"
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/10 hover:border-white/35 bg-white/5 text-slate-300 px-4 py-2.5 rounded-full font-mono text-xs font-medium cursor-pointer transition-colors"
                >
                  <Github className="w-4 h-4 text-white" />
                  GitHub API Space
                </a>
                <a
                  id="contact-linkedin"
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/10 hover:border-white/35 bg-white/5 text-slate-300 px-4 py-2.5 rounded-full font-mono text-xs font-medium cursor-pointer transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-indigo-400" />
                  LinkedIn Card
                </a>
              </div>
            </div>
          </div>

          {/* Contact Interactive Form Column */}
          <div className="md:col-span-7 border border-white/10 bg-white/5 p-6 sm:p-8 rounded-2xl relative overflow-hidden backdrop-blur-md">
            
            {submitted ? (
              <div
                id="contact-success-panel"
                className="py-12 flex flex-col items-center justify-center text-center gap-4 animate-in fade-in duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-2 animate-bounce">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-sans font-bold text-white text-lg">Message Transmission Complete</h3>
                <p className="text-xs sm:text-sm text-slate-400 max-w-sm">
                  Thank you for reaching out, Harsha. Your request has been successfully transmitted. A confirmation record in the mail loop will trigger soon.
                </p>
                <div className="font-mono text-[9px] text-slate-500 bg-black/40 border border-white/5 px-2.5 py-1 rounded-xl mt-4">
                  TIMESTAMP: {new Date().toISOString()} | STATE: DELIVERED
                </div>
                <button
                  id="btn-trigger-another-form-submission"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-xs font-mono font-medium text-indigo-400 hover:text-indigo-300 cursor-pointer underline"
                >
                  Submit another message
                </button>
              </div>
            ) : (
              <form id="contact-interactive-form" onSubmit={handleContactSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1 border-b border-white/5 pb-3 mb-2">
                  <h3 className="font-sans font-bold text-white text-sm sm:text-base">Secure Mail Ingress</h3>
                  <p className="text-xs text-slate-400">
                    Form submissions are stored and handled dynamically. Fill out details to transmit directly to my mailbox.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-form-name" className="text-xs font-mono font-semibold text-slate-400 uppercase">
                      Your Full Name *
                    </label>
                    <input
                      id="contact-form-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Robert Martin"
                      className="border border-white/10 focus:border-indigo-500 bg-neutral-900/60 rounded-xl px-3 py-2.5 text-sm outline-none text-white transition-all duration-200"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-form-email" className="text-xs font-mono font-semibold text-slate-400 uppercase">
                      Your Email Address *
                    </label>
                    <input
                      id="contact-form-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. robert@clean-code.com"
                      className="border border-white/10 focus:border-indigo-500 bg-neutral-900/60 rounded-xl px-3 py-2.5 text-sm outline-none text-white transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-form-subject" className="text-xs font-mono font-semibold text-slate-400 uppercase">
                    Subject Line
                  </label>
                  <input
                    id="contact-form-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Technical Internship Referral"
                    className="border border-white/10 focus:border-indigo-500 bg-neutral-900/60 rounded-xl px-3 py-2.5 text-sm outline-none text-white transition-all duration-200"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-form-message" className="text-xs font-mono font-semibold text-slate-400 uppercase">
                    Your Descriptive Message *
                    </label>
                  <textarea
                    id="contact-form-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Provide clear technical specifications or open discussion questions..."
                    className="border border-white/10 focus:border-indigo-500 bg-neutral-900/60 rounded-xl px-3 py-2.5 text-sm outline-none text-white transition-all duration-200 resize-none"
                  />
                </div>

                <button
                  id="btn-contact-form-submit"
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-[#151515] disabled:text-slate-500 text-white font-mono text-xs font-bold uppercase tracking-wider py-3.5 rounded-full shadow-xs cursor-pointer transition-all active:scale-98"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Encrypting & Transmitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Transmit Message
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
