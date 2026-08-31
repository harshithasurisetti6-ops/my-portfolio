import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Mail, Phone, MapPin, Github, Linkedin, Send, Sparkles, Download, CheckCircle2, MessageSquare, User } from 'lucide-react';
import { fireConfetti } from '../utils/confetti';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      fireConfetti({ count: 80, originY: 0.7 });
    }, 1000);
  };

  const handleDownloadResume = () => {
    fireConfetti({ count: 90, originY: 0.8 });
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3500);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center space-y-3 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-mono"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>LET'S CONNECT</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold"
        >
          Let's build something <span className="gradient-text-purple">amazing</span> together.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base"
        >
          Whether you're looking for an AI developer, exploring an engineering collaboration, or just want to chat about AI models and cloud architecture, I'd love to connect!
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Profile Card & Direct Info (5 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6"
        >
          {/* Avatar & Status */}
          <div className="flex items-center gap-4 border-b border-white/10 pb-6">
            <div className="relative">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-cyan-400 p-0.5 bg-gradient-to-tr from-cyan-400 to-purple-500">
                <img
                  src={PORTFOLIO_DATA.personal.avatarUrl}
                  alt={PORTFOLIO_DATA.personal.fullName}
                  className="w-full h-full object-cover rounded-full"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80";
                  }}
                />
              </div>
              <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#0b0f19]" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">
                {PORTFOLIO_DATA.personal.name}
              </h3>
              <p className="text-xs font-mono text-cyan-400">
                {PORTFOLIO_DATA.personal.title}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {PORTFOLIO_DATA.personal.status}
              </p>
            </div>
          </div>

          {/* Contact Details List */}
          <div className="space-y-4 text-sm">
            <a
              href={`mailto:${PORTFOLIO_DATA.personal.email}`}
              className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-cyan-400/40 hover:bg-white/[0.05] transition-all text-slate-300 hover:text-cyan-300 group"
            >
              <div className="w-9 h-9 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                <Mail className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <p className="text-xs text-slate-400">Email Address</p>
                <p className="text-sm font-semibold truncate">{PORTFOLIO_DATA.personal.email}</p>
              </div>
            </a>

            <a
              href={`tel:${PORTFOLIO_DATA.personal.phone.replace(/[\s-]+/g, '')}`}
              className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-purple-400/40 hover:bg-white/[0.05] transition-all text-slate-300 hover:text-purple-300 group"
            >
              <div className="w-9 h-9 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Phone Number</p>
                <p className="text-sm font-semibold">{PORTFOLIO_DATA.personal.phone}</p>
              </div>
            </a>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.02] border border-white/5 text-slate-300">
              <div className="w-9 h-9 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-400">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Location</p>
                <p className="text-sm font-semibold">{PORTFOLIO_DATA.personal.location}</p>
              </div>
            </div>
          </div>

          {/* Social Icons Row */}
          <div className="pt-2">
            <p className="text-xs font-mono text-slate-400 mb-3">CONNECT ACROSS THE WEB</p>
            <div className="flex items-center gap-3">
              <a
                href={PORTFOLIO_DATA.personal.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-cyan-400 hover:text-cyan-400 hover:shadow-glow-cyan transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href={PORTFOLIO_DATA.personal.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-purple-400 hover:text-purple-400 hover:shadow-glow-purple transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Mandatory Contact Section Resume Download Button */}
          <div className="pt-4 border-t border-white/10">
            <a
              href={PORTFOLIO_DATA.personal.resumeUrl}
              download="Surisetti_Harshitha_Resume.pdf"
              onClick={handleDownloadResume}
              className="btn-magnetic w-full py-3.5 px-6 rounded-2xl font-bold text-sm bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 text-white shadow-[0_0_25px_rgba(0,240,255,0.3)] hover:shadow-[0_0_35px_rgba(0,240,255,0.5)] flex items-center justify-center gap-2.5 transition-all"
            >
              {downloadSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-white animate-bounce" />
                  <span>Resume PDF Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 animate-bounce" />
                  <span>Download Full Resume PDF</span>
                </>
              )}
            </a>
          </div>

        </motion.div>

        {/* Right Column: Glassmorphism Contact Form (7 cols) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 glass-card p-6 sm:p-8 lg:p-10 rounded-3xl border border-white/10 relative"
        >
          <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-cyan-400" />
            <span>Send Me a Direct Message</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mb-6">
            Fill out this quick form and I will get back to you promptly.
          </p>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-8 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-center space-y-3"
            >
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
              <h4 className="text-xl font-bold text-white">Message Sent Successfully!</h4>
              <p className="text-sm text-slate-300">
                Thank you for reaching out. I've received your message and will reply soon.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-5 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                  Your Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Mercer"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                  Your Message or Project Vision
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your project, role, or collaboration idea..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-magnetic w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white shadow-glow-cyan flex items-center justify-center gap-2 hover:opacity-95 transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

        </motion.div>

      </div>
    </section>
  );
};
