import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiLayers, FiCode, FiServer } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

const techTags = [
  { name: 'Web Development', icon: '🌐' },
  { name: 'UI/UX Design', icon: '🎨' },
  { name: 'Database Management', icon: '🗄️' },
  { name: 'Problem Solving', icon: '🧩' },
  { name: 'System Design', icon: '📐' },
  { name: 'User-Centered Design', icon: '👤' },
];

export default function Project() {
  return (
    <section id="project" className="section-padding bg-white">
      <div className="container">
        {/* Header */}
        <motion.div {...fadeUp(0)} className="text-center mb-14">
          <span className="section-badge">
            <FiLayers size={13} /> Final Year Project
          </span>
          <h2 className="section-title mt-2">Featured Project</h2>
          <p className="section-subtitle mx-auto text-center">
            A hands-on project showcasing my ability to translate ideas into functional, user-centered applications.
          </p>
        </motion.div>

        {/* Project Card */}
        <motion.div {...fadeUp(0.15)} className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl">
            {/* Top banner */}
            <div className="relative h-52 flex items-center justify-center overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #1e3a5f 100%)' }}>
              {/* Floating food icons */}
              <div className="absolute inset-0 flex items-center justify-center gap-12 opacity-10 text-6xl select-none">
                <span className="animate-bounce" style={{ animationDelay: '0s' }}>🍕</span>
                <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>🍔</span>
                <span className="animate-bounce" style={{ animationDelay: '0.6s' }}>🍜</span>
                <span className="animate-bounce" style={{ animationDelay: '0.9s' }}>🥗</span>
                <span className="animate-bounce" style={{ animationDelay: '1.2s' }}>🍱</span>
              </div>

              <div className="relative z-10 text-center px-6">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-2xl shadow-lg">
                    🍽️
                  </div>
                  <div className="text-left">
                    <h3 className="text-white text-2xl font-black">Eat Vault</h3>
                    <p className="text-orange-300 text-sm font-medium">Final Year Project</p>
                  </div>
                </div>
                <span className="bg-green-500/20 text-green-300 text-xs font-bold px-3 py-1 rounded-full border border-green-500/30">
                  ✓ Completed
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 md:p-10">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Description */}
                <div>
                  <h4 className="text-slate-800 font-bold text-lg mb-3">Project Overview</h4>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    <strong>Eat Vault</strong> is a food management web application developed as a final-year
                    project to solve real-world food management challenges. The platform offers a clean,
                    user-friendly experience for organizing, tracking, and managing food-related information.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    The project involved end-to-end development: from <em>requirement analysis</em> and
                    <em> system design</em> through to a <em>functional, user-centered application</em>.
                    It reflects strong problem-solving skills and the ability to translate an idea into a
                    deployable product.
                  </p>
                </div>

                {/* Details */}
                <div>
                  <h4 className="text-slate-800 font-bold text-lg mb-3">Key Highlights</h4>
                  <ul className="space-y-3">
                    {[
                      { icon: <FiLayers size={15} />, text: 'Full requirement analysis & system design' },
                      { icon: <FiCode size={15} />, text: 'Clean, responsive, user-friendly UI/UX' },
                      { icon: <FiServer size={15} />, text: 'End-to-end full-stack development' },
                      { icon: <HiSparkles size={15} />, text: 'Real-world problem-solving approach' },
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-0.5 w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                          {item.icon}
                        </span>
                        <span className="text-slate-600 text-sm">{item.text}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech tags */}
                  <div className="mt-5">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Technologies &amp; Concepts</p>
                    <div className="flex flex-wrap gap-2">
                      {techTags.map(t => (
                        <span key={t.name} className="inline-flex items-center gap-1 bg-slate-50 text-slate-700 text-xs font-medium px-2.5 py-1 rounded-lg border border-slate-200">
                          {t.icon} {t.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* What it demonstrates */}
              <div className="mt-8 pt-8 border-t border-slate-100">
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Skills Demonstrated</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { emoji: '🔍', label: 'Research' },
                    { emoji: '🧠', label: 'Critical Thinking' },
                    { emoji: '🏗️', label: 'System Design' },
                    { emoji: '🚀', label: 'Execution' },
                  ].map(d => (
                    <div key={d.label} className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl py-3 px-2 border border-blue-100">
                      <div className="text-2xl mb-1">{d.emoji}</div>
                      <p className="text-xs font-bold text-slate-700">{d.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
