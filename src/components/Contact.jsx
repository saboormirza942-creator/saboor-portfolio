import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiAlertCircle, FiMessageSquare } from 'react-icons/fi';
import emailjs from '@emailjs/browser';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

const contactInfo = [
  {
    icon: <FiMail size={20} />,
    label: 'Email',
    value: 'saboormirza233@gmail.com',
    href: 'mailto:saboormirza233@gmail.com',
    color: 'from-blue-600 to-cyan-500',
  },
  {
    icon: <FiPhone size={20} />,
    label: 'Phone',
    value: '+92 323 7252105',
    href: 'tel:+923237252105',
    color: 'from-violet-600 to-purple-500',
  },
  {
    icon: <FiMapPin size={20} />,
    label: 'Location',
    value: 'Pakistan (Remote Worldwide)',
    href: null,
    color: 'from-orange-500 to-pink-500',
  },
];

export default function Contact() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      // Using EmailJS — replace with your own Service ID, Template ID, Public Key
      await emailjs.sendForm(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        formRef.current,
        'YOUR_PUBLIC_KEY',
      );
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section-padding" style={{ background: 'linear-gradient(180deg, #eff6ff 0%, #f8fafc 100%)' }}>
      <div className="container">
        {/* Header */}
        <motion.div {...fadeUp(0)} className="text-center mb-14">
          <span className="section-badge">
            <FiMessageSquare size={13} /> Contact
          </span>
          <h2 className="section-title mt-2">Let&apos;s Work Together</h2>
          <p className="section-subtitle mx-auto text-center">
            Have a project in mind? I&apos;d love to hear about it. Drop me a message and I&apos;ll get back to you promptly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left — Info */}
          <motion.div {...fadeUp(0.1)} className="space-y-6">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white relative overflow-hidden">
              {/* Glows */}
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20 blur-3xl"
                style={{ background: 'radial-gradient(circle, #3b82f6, transparent)' }} />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full opacity-20 blur-3xl"
                style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }} />

              <div className="relative z-10">
                <h3 className="text-xl font-black mb-2">Get In Touch</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-7">
                  I&apos;m currently available for freelance and remote content writing projects. Whether you need blog posts,
                  SEO content, or web copy, I&apos;m ready to deliver quality work.
                </p>

                <div className="space-y-5">
                  {contactInfo.map(item => (
                    <div key={item.label} className="flex items-center gap-4">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-slate-500 text-xs uppercase tracking-wider">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} className="text-white font-medium hover:text-blue-300 transition-colors text-sm">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-white font-medium text-sm">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-slate-400 text-xs uppercase tracking-widest mb-3">Response Time</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <p className="text-white text-sm font-medium">Usually replies within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interests */}
            <div className="card">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">My Interests</p>
              <div className="flex flex-wrap gap-2">
                {['Content Writing ✍️', 'Reading 📚', 'Technology 💻', 'Artificial Intelligence 🤖', 'Digital Marketing 📈'].map(interest => (
                  <span key={interest} className="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-100">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div {...fadeUp(0.2)}>
            <div className="card">
              <h3 className="font-bold text-slate-800 text-xl mb-6">Send a Message</h3>

              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 bg-green-50 text-green-700 border border-green-200 rounded-xl p-4 mb-5"
                >
                  <FiCheckCircle size={20} />
                  <p className="text-sm font-medium">Message sent successfully! I&apos;ll get back to you soon.</p>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 bg-red-50 text-red-700 border border-red-200 rounded-xl p-4 mb-5"
                >
                  <FiAlertCircle size={20} />
                  <p className="text-sm font-medium">Something went wrong. Please email me directly.</p>
                </motion.div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Name *</label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Subject *</label>
                  <input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="How can I help you?"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="input-field resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend size={16} /> Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
