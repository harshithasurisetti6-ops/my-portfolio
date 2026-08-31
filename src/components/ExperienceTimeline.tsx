import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2, TrendingUp, Sparkles, Building2 } from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10">
      {/* Header */}
      <div className="text-center space-y-3 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono"
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>CAREER PATH</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold"
        >
          Experience & <span className="gradient-text-cyan">Internships</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base"
        >
          Hands-on enterprise data analytics, feature engineering, and statistical modeling in fast-paced environments.
        </motion.p>
      </div>

      {/* Vertical Animated Timeline */}
      <div className="relative">
        {/* Glowing Center Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-500 transform md:-translate-x-1/2 shadow-[0_0_12px_rgba(0,240,255,0.6)]" />

        <div className="space-y-12">
          {PORTFOLIO_DATA.experiences.map((exp, index) => {
            return (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7 }}
                className="relative flex flex-col md:flex-row items-start md:items-center gap-8 group"
              >
                {/* Glowing Node on Timeline */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 -translate-x-1/2 rounded-full bg-[#0b0f19] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_16px_rgba(0,240,255,0.8)] z-20 group-hover:scale-125 transition-transform duration-300">
                  <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
                </div>

                {/* Timeline Card */}
                <div className="ml-12 md:ml-0 md:w-full">
                  <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 group-hover:border-cyan-400/50 transition-all duration-300 relative overflow-hidden">
                    {/* Top Glow Accent Bar */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600" />

                    {/* Role & Company Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4 mb-5">
                      <div>
                        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-medium mb-2">
                          <Sparkles className="w-3 h-3" />
                          <span>{exp.badge}</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                          <Building2 className="w-5 h-5 text-cyan-400" />
                          <span>{exp.company}</span>
                        </h3>
                        <p className="text-base font-semibold text-cyan-300 mt-1">
                          {exp.role}
                        </p>
                      </div>

                      <div className="flex flex-col sm:items-end gap-1.5 text-xs text-slate-400 font-mono">
                        <div className="flex items-center gap-1.5 bg-white/[0.04] px-3 py-1 rounded-lg border border-white/5">
                          <Calendar className="w-3.5 h-3.5 text-purple-400" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-pink-400" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Description Narrative */}
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                      {exp.description}
                    </p>

                    {/* Responsibilities List */}
                    <div className="space-y-3 mb-6">
                      <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                        Key Responsibilities & Deliverables
                      </h4>
                      <ul className="space-y-2.5">
                        {exp.responsibilities.map((resp, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                            <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Key Achievements */}
                    <div className="p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 mb-6 space-y-2">
                      <h4 className="text-xs font-mono text-cyan-300 uppercase tracking-wider font-semibold flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Key Quantitative Impact</span>
                      </h4>
                      <ul className="space-y-1.5">
                        {exp.achievements.map((ach, idx) => (
                          <li key={idx} className="text-xs sm:text-sm text-slate-300">
                            - {ach}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {exp.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-xl text-xs font-medium bg-white/[0.04] border border-white/10 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-300 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
