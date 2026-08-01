import React from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiBookOpen, FiGlobe, FiZap } from 'react-icons/fi';
import { HiAcademicCap } from 'react-icons/hi2';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

const highlights = [
  {
    icon: <HiAcademicCap size={22} />,
    title: 'BSCS Graduate',
    desc: 'Analytical thinker with a technical foundation — great for structured, research-backed content.',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    icon: <FiGlobe size={20} />,
    title: 'Global Mindset',
    desc: 'Open to international remote work. Fluent in English with strong cross-cultural communication.',
    color: 'from-violet-500 to-blue-500',
  },
  {
    icon: <FiZap size={20} />,
    title: 'AI-Enhanced Workflow',
    desc: 'Uses ChatGPT & Claude AI to accelerate research, brainstorm ideas, and polish content.',
    color: 'from-cyan-500 to-teal-400',
  },
  {
    icon: <FiBookOpen size={20} />,
    title: 'SEO-First Thinking',
    desc: 'Every piece of content is crafted with keyword research and on-page SEO best practices in mind.',
    color: 'from-orange-400 to-pink-500',
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container">
        {/* Header */}
        <motion.div {...fadeUp(0)} className="text-center mb-16">
          <span className="section-badge">
            <FiUser size={13} /> About Me
          </span>
          <h2 className="section-title mt-2">Who I Am &amp; What I Do</h2>
          <p className="section-subtitle mx-auto text-center">
            A detail-oriented content writer blending technical expertise with creative storytelling.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left — text */}
          <motion.div {...fadeUp(0.15)}>
            <div className="relative">
              {/* Decorative card behind */}
              <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl border-2 border-dashed border-blue-200" />
              <div className="relative bg-gradient-to-br from-blue-50 via-cyan-50 to-white rounded-3xl p-8 border border-blue-100">
                <p className="text-slate-600 leading-relaxed mb-5">
                  I&apos;m <strong className="text-slate-800">Saboor Mirza</strong>, a BSCS fresh graduate from Pakistan with a
                  genuine passion for content creation. My technical degree trained me to think analytically,
                  break complex ideas into digestible pieces, and communicate with precision — all essential
                  traits of a great content writer.
                </p>
                <p className="text-slate-600 leading-relaxed mb-5">
                  I specialize in <span className="text-blue-600 font-semibold">SEO-optimized blog writing</span>,
                  engaging <span className="text-blue-600 font-semibold">web copywriting</span>, and
                  <span className="text-blue-600 font-semibold"> AI-assisted content creation</span>. I combine
                  thorough research with modern AI tools to deliver content that ranks, reads well, and converts.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  I&apos;m <span className="text-green-600 font-semibold">immediately available</span> for freelance
                  and remote projects, and I bring the discipline, communication skills, and fast-learning mindset
                  that international clients need.
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {['Fresh Graduate', 'Remote-Ready', 'Fast Learner', 'Detail-Oriented', 'SEO Focused'].map(t => (
                    <span key={t} className="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-100">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Languages */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { lang: 'English', level: 'Professional', emoji: '🇬🇧' },
                { lang: 'Urdu', level: 'Native', emoji: '🇵🇰' },
                { lang: 'Punjabi', level: 'Native', emoji: '⭐' },
              ].map(l => (
                <div key={l.lang} className="card text-center py-4 px-3">
                  <div className="text-2xl mb-1">{l.emoji}</div>
                  <p className="text-sm font-bold text-slate-800">{l.lang}</p>
                  <p className="text-xs text-slate-500">{l.level}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — highlights grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeUp(0.1 + i * 0.12)}
                className="card group"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
