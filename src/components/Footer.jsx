import React from 'react';
import { FiMail, FiPhone, FiMapPin, FiHeart } from 'react-icons/fi';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Project', href: '#project' },
  { label: 'Services', href: '#services' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container py-14">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-white text-sm font-black shadow-md">
                SM
              </span>
              <span className="font-black text-xl gradient-text">Saboor Mirza</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Content Writer · SEO Specialist · AI Content Expert. Crafting words that inform, engage, and convert for international clients worldwide.
            </p>
            <div className="inline-flex items-center gap-1.5 bg-green-500/10 text-green-400 text-xs font-semibold px-3 py-1.5 rounded-full border border-green-500/20">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for Work
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Quick Links</p>
            <ul className="space-y-2.5">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                    className="text-slate-400 hover:text-blue-400 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Contact Info</p>
            <div className="space-y-3">
              <a href="mailto:saboormirza233@gmail.com" className="flex items-center gap-3 text-slate-400 hover:text-blue-400 transition-colors text-sm">
                <span className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                  <FiMail size={14} />
                </span>
                saboormirza233@gmail.com
              </a>
              <a href="tel:+923237252105" className="flex items-center gap-3 text-slate-400 hover:text-blue-400 transition-colors text-sm">
                <span className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center flex-shrink-0">
                  <FiPhone size={14} />
                </span>
                +92 323 7252105
              </a>
              <div className="flex items-center gap-3 text-slate-400 text-sm">
                <span className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                  <FiMapPin size={14} />
                </span>
                Pakistan (Remote Worldwide)
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Saboor Mirza. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <FiHeart className="text-red-400" size={12} /> using React & Vite
          </p>
        </div>
      </div>
    </footer>
  );
}
