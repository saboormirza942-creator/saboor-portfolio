import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiMail, FiMapPin, FiDownload, FiArrowRight, FiPhone } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';

const floatVariants = {
  animate: {
    y: [0, -14, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #e0f2fe 50%, #f0f9ff 100%)' }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3b82f6, #0ea5e9)' }} />
      <div className="absolute bottom-20 left-10 w-60 h-60 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8b5cf6, #3b82f6)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #06b6d4, #2563eb)' }} />

      {/* Floating badge cards */}
      <motion.div
        variants={floatVariants}
        animate="animate"
        className="absolute top-28 right-[8%] hidden xl:flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-white/60 z-10"
      >
        <span className="text-xl">✍️</span>
        <div>
          <p className="text-xs font-semibold text-slate-700">SEO Expert</p>
          <p className="text-xs text-slate-500">Keyword Research</p>
        </div>
      </motion.div>

      <motion.div
        variants={floatVariants}
        animate={{ y: [0, 12, 0], transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 } }}
        className="absolute bottom-36 right-[12%] hidden xl:flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-white/60 z-10"
      >
        <span className="text-xl">🤖</span>
        <div>
          <p className="text-xs font-semibold text-slate-700">AI-Enhanced</p>
          <p className="text-xs text-slate-500">ChatGPT & Claude</p>
        </div>
      </motion.div>

      <motion.div
        variants={floatVariants}
        animate={{ y: [0, -10, 0], transition: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 } }}
        className="absolute top-44 left-[6%] hidden xl:flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-white/60 z-10"
      >
        <span className="text-xl">📝</span>
        <div>
          <p className="text-xs font-semibold text-slate-700">Content Writer</p>
          <p className="text-xs text-slate-500">Blogs & Articles</p>
        </div>
      </motion.div>

      <div className="container relative z-10 py-28">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

            {/* ── Left: Text ── */}
            <div className="flex-1 text-center lg:text-left order-2 lg:order-1">

              {/* Badge */}
              <motion.div {...fadeUp(0.1)} className="flex justify-center lg:justify-start mb-6">
                <span className="section-badge">
                  <HiSparkles className="text-blue-500" />
                  Available for Remote Work
                </span>
              </motion.div>

              {/* Name */}
              <motion.h1 {...fadeUp(0.2)} className="font-playfair mb-4"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', fontWeight: 700, lineHeight: 1.1, color: '#0f172a' }}>
                Hi, I&apos;m <span className="gradient-text">Saboor Mirza</span>
              </motion.h1>

              {/* Typing animation */}
              <motion.div {...fadeUp(0.35)} className="text-xl md:text-2xl font-semibold text-slate-600 mb-6 h-9">
                <TypeAnimation
                  sequence={[
                    'Content Writer', 1800,
                    'SEO Content Writer', 1800,
                    'Blog & Copywriter', 1800,
                    'AI Content Specialist', 1800,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="gradient-text"
                />
              </motion.div>

              {/* Summary snippet */}
              <motion.p {...fadeUp(0.45)} className="text-slate-500 text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                BSCS graduate with a passion for crafting clear, engaging, and SEO-optimized content.
                Combining a technical background with creative writing to deliver outstanding results for international clients.
              </motion.p>

              {/* Meta info */}
              <motion.div {...fadeUp(0.55)} className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10 text-sm text-slate-500">
                <span className="flex items-center gap-1.5">
                  <FiMail className="text-blue-500" size={15} />
                  saboormirza233@gmail.com
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-300 hidden sm:block" />
                <span className="flex items-center gap-1.5">
                  <FiPhone className="text-blue-500" size={15} />
                  +92 323 7252105
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-300 hidden sm:block" />
                <span className="flex items-center gap-1.5">
                  <FiMapPin className="text-blue-500" size={15} />
                  Pakistan (Remote Worldwide)
                </span>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div {...fadeUp(0.65)} className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a href="mailto:saboormirza233@gmail.com" className="btn-primary">
                  <FiMail size={17} /> Hire Me
                  <FiArrowRight size={16} />
                </a>
                <a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="btn-outline">
                  Learn More
                </a>
              </motion.div>

              {/* Stats */}
              <motion.div {...fadeUp(0.75)} className="mt-12 grid grid-cols-3 gap-6 max-w-sm mx-auto lg:mx-0">
                {[
                  { value: '3.10', label: 'CGPA', sub: '/ 4.00' },
                  { value: '5+', label: 'Tools', sub: 'AI & Writing' },
                  { value: '100%', label: 'Remote', sub: 'Ready' },
                ].map((s) => (
                  <div key={s.label} className="text-center lg:text-left">
                    <p className="text-2xl md:text-3xl font-black gradient-text">{s.value}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
                    <p className="text-sm font-semibold text-slate-600">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* ── Right: Photo ── */}
            <motion.div
              {...fadeUp(0.3)}
              className="order-1 lg:order-2 flex-shrink-0 flex flex-col items-center"
            >
              {/* Glow ring */}
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 opacity-30 blur-2xl scale-110" />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden ring-4 ring-white/80 shadow-2xl"
                >
                  <img
                    src="/saboor.jpg"
                    alt="Saboor Mirza"
                    className="w-full h-full object-cover object-top"
                  />
                </motion.div>
                {/* Available badge */}
                <motion.span
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white inline-block animate-pulse" />
                  Open to Work
                </motion.span>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
