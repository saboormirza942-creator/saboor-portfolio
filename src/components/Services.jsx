import React from 'react';
import { motion } from 'framer-motion';
import { FiFeather, FiTrendingUp, FiEdit3, FiCpu, FiSearch, FiCheckCircle } from 'react-icons/fi';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

const services = [
  {
    icon: <FiFeather size={24} />,
    title: 'Content Writing',
    tagline: 'Words that inform and inspire',
    color: 'from-blue-600 to-cyan-500',
    glow: 'rgba(37,99,235,0.15)',
    features: [
      'Blog posts & long-form articles',
      'Website & landing page copy',
      'Product descriptions',
      'Newsletter content',
    ],
  },
  {
    icon: <FiTrendingUp size={24} />,
    title: 'SEO Content Writing',
    tagline: 'Content that ranks & converts',
    color: 'from-violet-600 to-purple-500',
    glow: 'rgba(124,58,237,0.15)',
    features: [
      'Keyword-optimized articles',
      'On-page SEO best practices',
      'Competitor research & gap analysis',
      'Meta titles & descriptions',
    ],
    highlight: true,
  },
  {
    icon: <FiEdit3 size={24} />,
    title: 'Blog & Copywriting',
    tagline: 'Engaging stories, powerful CTAs',
    color: 'from-cyan-600 to-teal-500',
    glow: 'rgba(6,182,212,0.15)',
    features: [
      'Niche blog writing',
      'Sales & marketing copy',
      'Email copywriting',
      'Social media content',
    ],
  },
  {
    icon: <FiCpu size={24} />,
    title: 'AI-Assisted Content',
    tagline: 'Speed + quality, powered by AI',
    color: 'from-orange-500 to-pink-500',
    glow: 'rgba(249,115,22,0.15)',
    features: [
      'AI-enhanced drafting (ChatGPT, Claude)',
      'Faster turnaround times',
      'Human-reviewed & polished output',
      'Brainstorming & ideation support',
    ],
  },
  {
    icon: <FiSearch size={24} />,
    title: 'Keyword Research',
    tagline: 'Find the terms that matter',
    color: 'from-emerald-500 to-green-400',
    glow: 'rgba(16,185,129,0.15)',
    features: [
      'Topic cluster research',
      'Long-tail keyword discovery',
      'Search intent analysis',
      'Competitor keyword gap',
    ],
  },
  {
    icon: <FiCheckCircle size={24} />,
    title: 'Proofreading & Editing',
    tagline: 'Polish every word to perfection',
    color: 'from-rose-500 to-red-400',
    glow: 'rgba(244,63,94,0.15)',
    features: [
      'Grammar & spelling correction',
      'Flow & readability improvement',
      'Tone & voice consistency',
      'Plagiarism check & originality',
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding" style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%)' }}>
      <div className="container">
        {/* Header */}
        <motion.div {...fadeUp(0)} className="text-center mb-14">
          <span className="section-badge">
            <FiFeather size={13} /> Services
          </span>
          <h2 className="section-title mt-2">What I Offer</h2>
          <p className="section-subtitle mx-auto text-center">
            Comprehensive content solutions tailored to help your brand grow, rank, and resonate with your audience.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              {...fadeUp(0.08 * i)}
              className={`relative card group overflow-hidden ${s.highlight ? 'ring-2 ring-violet-400/50' : ''}`}
              style={{ '--glow': s.glow }}
            >
              {s.highlight && (
                <div className="absolute top-4 right-4 bg-violet-100 text-violet-700 text-xs font-bold px-2.5 py-1 rounded-full">
                  ⭐ Popular
                </div>
              )}

              {/* Glow blob on hover */}
              <div
                className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle, var(--glow, rgba(37,99,235,0.15)), transparent)` }}
              />

              {/* Icon */}
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white shadow-md mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {s.icon}
              </div>

              <h3 className="font-bold text-slate-800 text-lg mb-1">{s.title}</h3>
              <p className="text-sm text-slate-500 mb-4 italic">{s.tagline}</p>

              <ul className="space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className={`mt-0.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br ${s.color} flex-shrink-0 mt-1.5`} />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div {...fadeUp(0.4)} className="mt-14">
          <div className="relative rounded-3xl overflow-hidden p-10 text-center"
            style={{ background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 60%, #1e3a5f 100%)' }}>
            {/* Glows */}
            <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full opacity-20 blur-3xl pointer-events-none"
              style={{ background: 'radial-gradient(circle, #3b82f6, transparent)' }} />
            <div className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full opacity-20 blur-3xl pointer-events-none"
              style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }} />

            <div className="relative z-10">
              <p className="text-blue-300 text-sm font-semibold uppercase tracking-widest mb-3">Ready to work together?</p>
              <h3 className="text-white text-3xl font-black mb-4">Let&apos;s Create Something Amazing</h3>
              <p className="text-slate-400 mb-7 max-w-lg mx-auto">
                I&apos;m available immediately for freelance and remote projects. Reach out and let&apos;s discuss how I can help grow your content.
              </p>
              <a href="mailto:saboormirza233@gmail.com" className="btn-primary">
                ✉️ Get In Touch
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
