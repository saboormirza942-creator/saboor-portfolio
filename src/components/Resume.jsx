import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiCalendar, FiAward, FiBriefcase, FiBookOpen } from 'react-icons/fi';
import { HiAcademicCap } from 'react-icons/hi2';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

const timelineItems = [
  {
    icon: <HiAcademicCap size={18} />,
    type: 'Education',
    color: 'from-blue-600 to-cyan-500',
    title: 'Bachelor of Science in Computer Science (BSCS)',
    subtitle: 'Fresh Graduate — CGPA: 3.10 / 4.00',
    period: '2020 – 2024',
    desc: 'Completed a full BSCS degree with coursework and projects that strengthened analytical thinking, research skills, and structured problem-solving — all directly transferable to content writing.',
    tags: ['Computer Science', 'Research', 'Problem Solving', 'System Design'],
  },
  {
    icon: <FiBriefcase size={18} />,
    type: 'Project',
    color: 'from-violet-600 to-purple-500',
    title: 'Eat Vault — Final Year Project',
    subtitle: 'Food Management Web Application',
    period: '2023 – 2024',
    desc: 'Developed a full-stack food management web application, demonstrating requirement analysis, system design, and user-centered development principles.',
    tags: ['Web Development', 'UI/UX', 'Project Management', 'Team Work'],
  },
  {
    icon: <FiBookOpen size={18} />,
    type: 'Self-Development',
    color: 'from-cyan-600 to-teal-500',
    title: 'Content Writing & SEO Self-Learning',
    subtitle: 'Ongoing Skill Development',
    period: '2024 – Present',
    desc: 'Continuously developing writing ability through self-directed blog writing, article writing, and SEO content. Staying current with keyword research strategies and AI writing tools.',
    tags: ['Blog Writing', 'SEO', 'ChatGPT', 'Claude AI', 'Keyword Research'],
  },
  {
    icon: <FiAward size={18} />,
    type: 'Achievement',
    color: 'from-orange-500 to-pink-500',
    title: 'Certifications — In Progress',
    subtitle: 'Expanding Professional Credentials',
    period: '2024 – Present',
    desc: 'Actively pursuing professional certifications in content writing, SEO, and digital marketing to formally validate expertise and enhance client trust.',
    tags: ['Certifications', 'Digital Marketing', 'Professional Growth'],
  },
];

export default function Resume() {
  return (
    <section id="resume" className="section-padding bg-white">
      <div className="container">
        {/* Header */}
        <motion.div {...fadeUp(0)} className="text-center mb-14">
          <span className="section-badge">
            <FiBookOpen size={13} /> Resume
          </span>
          <h2 className="section-title mt-2">Education &amp; Experience</h2>
          <p className="section-subtitle mx-auto text-center">
            My academic journey and hands-on experience that shape my skills and professional outlook.
          </p>
        </motion.div>

        {/* Profile Card with Photo */}
        <motion.div {...fadeUp(0.1)} className="flex flex-col sm:flex-row items-center gap-8 bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 rounded-3xl p-8 mb-14 max-w-3xl mx-auto shadow-sm">
          {/* Photo */}
          <div className="relative flex-shrink-0">
            <div className="w-36 h-36 rounded-3xl overflow-hidden ring-4 ring-white shadow-xl">
              <img
                src="/saboor.jpg"
                alt="Saboor Mirza"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Online badge */}
            <span className="absolute -bottom-2 -right-2 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white inline-block"></span>
              Available
            </span>
          </div>

          {/* Info */}
          <div className="text-center sm:text-left">
            <h3 className="text-2xl font-black text-slate-800 mb-1">Saboor Mirza</h3>
            <p className="gradient-text font-bold text-base mb-3">Content Writer · SEO Specialist · AI Content Expert</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              {['BSCS Graduate','Pakistan 🇵🇰','Remote Worldwide','Immediate Start'].map(tag => (
                <span key={tag} className="bg-white text-slate-600 text-xs font-semibold px-3 py-1 rounded-full border border-blue-100 shadow-sm">{tag}</span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Quick stats */}
        <motion.div {...fadeUp(0.2)} className="grid grid-cols-2 sm:grid-cols-4 gap-5 mb-14">
          {[
            { icon: '🎓', value: 'BSCS', label: 'Degree', sub: '3.10 CGPA' },
            { icon: '🤖', value: '3+', label: 'AI Tools', sub: 'Proficient' },
            { icon: '🌍', value: '3', label: 'Languages', sub: 'Spoken' },
            { icon: '✅', value: '100%', label: 'Remote Ready', sub: 'Immediate Start' },
          ].map(s => (
            <div key={s.label} className="card text-center hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-2">{s.icon}</div>
              <p className="text-2xl font-black gradient-text">{s.value}</p>
              <p className="text-sm font-bold text-slate-700">{s.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{s.sub}</p>
            </div>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-violet-400 to-orange-400 opacity-30 hidden sm:block" />

            <div className="space-y-8">
              {timelineItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  {...fadeUp(0.1 + i * 0.12)}
                  className="relative flex gap-6 sm:pl-16"
                >
                  {/* Icon dot */}
                  <div className={`absolute left-0 top-1.5 w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-md z-10 flex-shrink-0 hidden sm:flex`}>
                    {item.icon}
                  </div>

                  {/* Card */}
                  <div className="card w-full">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <span className={`text-xs font-bold uppercase tracking-widest bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                          {item.type}
                        </span>
                        <h3 className="text-slate-800 font-bold text-lg leading-tight">{item.title}</h3>
                        <p className="text-slate-500 text-sm">{item.subtitle}</p>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-50 text-slate-600 text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-200 flex-shrink-0">
                        <FiCalendar size={12} />
                        {item.period}
                      </div>
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed mb-4">{item.desc}</p>

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map(tag => (
                        <span key={tag} className="bg-slate-50 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-lg border border-slate-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Download CTA */}
        <motion.div {...fadeUp(0.5)} className="mt-14 text-center">
          <div className="inline-flex items-center gap-4 bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl px-8 py-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-md">
              <FiDownload size={20} />
            </div>
            <div className="text-left">
              <p className="font-bold text-slate-800">Want my full CV?</p>
              <p className="text-sm text-slate-500">Send me an email and I&apos;ll share it right away.</p>
            </div>
            <a href="mailto:saboormirza233@gmail.com?subject=CV Request — Saboor Mirza"
              className="btn-primary ml-4 whitespace-nowrap">
              <FiDownload size={16} /> Request CV
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
