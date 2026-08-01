import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiSearch, FiTool, FiStar } from 'react-icons/fi';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

const skillGroups = [
  {
    icon: <FiCode size={18} />,
    category: 'Writing',
    color: 'from-blue-600 to-cyan-500',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    skills: [
      { name: 'Content Writing', level: 90 },
      { name: 'SEO Writing', level: 88 },
      { name: 'Blog Writing', level: 92 },
      { name: 'Copywriting', level: 85 },
      { name: 'Article Writing', level: 90 },
      { name: 'AI-Assisted Writing', level: 95 },
    ],
  },
  {
    icon: <FiSearch size={18} />,
    category: 'Research & Editing',
    color: 'from-violet-600 to-purple-500',
    bgColor: 'bg-violet-50',
    borderColor: 'border-violet-200',
    skills: [
      { name: 'Keyword Research', level: 85 },
      { name: 'Web Research', level: 92 },
      { name: 'Proofreading', level: 90 },
      { name: 'Content Editing', level: 88 },
    ],
  },
  {
    icon: <FiTool size={18} />,
    category: 'Tools & Tech',
    color: 'from-cyan-600 to-teal-500',
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
    skills: [
      { name: 'ChatGPT', level: 95 },
      { name: 'Claude AI', level: 92 },
      { name: 'Microsoft Word', level: 95 },
      { name: 'Google Docs', level: 95 },
      { name: 'Basic HTML', level: 70 },
      { name: 'Basic CSS', level: 65 },
    ],
  },
  {
    icon: <FiStar size={18} />,
    category: 'Core Strengths',
    color: 'from-orange-500 to-pink-500',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    skills: [
      { name: 'Communication', level: 93 },
      { name: 'Time Management', level: 90 },
      { name: 'Critical Thinking', level: 88 },
      { name: 'Teamwork', level: 91 },
    ],
  },
];

function SkillBar({ name, level, color, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="mb-4"
    >
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-slate-700">{name}</span>
        <span className="text-xs font-bold text-slate-500">{level}%</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 + index * 0.08, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [active, setActive] = useState(0);

  return (
    <section id="skills" className="section-padding" style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%)' }}>
      <div className="container">
        {/* Header */}
        <motion.div {...fadeUp(0)} className="text-center mb-14">
          <span className="section-badge">
            <FiStar size={13} /> My Skills
          </span>
          <h2 className="section-title mt-2">Skills &amp; Expertise</h2>
          <p className="section-subtitle mx-auto text-center">
            A comprehensive set of writing and technical skills developed through education and continuous self-improvement.
          </p>
        </motion.div>

        {/* Tab selector */}
        <motion.div {...fadeUp(0.1)} className="flex flex-wrap justify-center gap-3 mb-10">
          {skillGroups.map((g, i) => (
            <button
              key={g.category}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                active === i
                  ? `bg-gradient-to-r ${g.color} text-white border-transparent shadow-md scale-105`
                  : `${g.bgColor} ${g.borderColor} text-slate-600 hover:scale-105`
              }`}
            >
              {g.icon}
              {g.category}
            </button>
          ))}
        </motion.div>

        {/* Active group */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl mx-auto"
        >
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${skillGroups[active].color} flex items-center justify-center text-white shadow-md`}>
                {skillGroups[active].icon}
              </div>
              <div>
                <h3 className="font-bold text-slate-800">{skillGroups[active].category}</h3>
                <p className="text-xs text-slate-500">{skillGroups[active].skills.length} skills</p>
              </div>
            </div>
            {skillGroups[active].skills.map((skill, i) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                color={skillGroups[active].color}
                index={i}
              />
            ))}
          </div>
        </motion.div>

        {/* All skill tags */}
        <motion.div {...fadeUp(0.3)} className="mt-12 text-center">
          <p className="text-sm text-slate-500 mb-4 font-medium uppercase tracking-wide">All Skills At A Glance</p>
          <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto">
            {skillGroups.flatMap(g => g.skills).map(s => (
              <span
                key={s.name}
                className="bg-white text-slate-700 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-slate-200 shadow-sm hover:border-blue-300 hover:text-blue-600 transition-all cursor-default"
              >
                {s.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
