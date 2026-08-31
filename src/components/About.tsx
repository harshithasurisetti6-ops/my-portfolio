import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { User, Target, Zap, Heart, Compass, CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10">
      {/* Section Header */}
      <div className="text-center space-y-3 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono"
        >
          <User className="w-3.5 h-3.5" />
          <span>ABOUT ME</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold"
        >
          Driven by <span className="gradient-text-purple">Curiosity</span>, Powered by <span className="gradient-text-cyan">AI</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base"
        >
          A peek into my background, technical philosophy, and passion for engineering intelligent systems.
        </motion.p>
      </div>

      {/* Main Grid: Narrative & Key Highlights */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Narrative Storytelling (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Bio Paragraphs with staggered scroll animations */}
          {PORTFOLIO_DATA.personal.bio.map((paragraph, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-card p-6 sm:p-7 rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-400 to-purple-500" />
              <p className="text-slate-300 leading-relaxed text-base font-normal">
                {paragraph}
              </p>
            </motion.div>
          ))}

          {/* Career Objective Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card p-6 sm:p-7 rounded-2xl border-l-4 border-l-cyan-400 space-y-3"
          >
            <div className="flex items-center gap-2.5 text-cyan-300 font-semibold text-sm">
              <Target className="w-4 h-4" />
              <span>Career Objective</span>
            </div>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {PORTFOLIO_DATA.about.objective}
            </p>
          </motion.div>

          {/* Future Vision & Goals */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card p-6 sm:p-7 rounded-2xl border-l-4 border-l-purple-500 space-y-3"
          >
            <div className="flex items-center gap-2.5 text-purple-300 font-semibold text-sm">
              <Compass className="w-4 h-4" />
              <span>Future Vision & AI Leadership</span>
            </div>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {PORTFOLIO_DATA.about.futureGoals}
            </p>
          </motion.div>
        </div>

        {/* Right Column: Strengths & Technical Interests (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Professional Strengths */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-6 sm:p-7 rounded-2xl space-y-5"
          >
            <div className="flex items-center gap-2.5 text-pink-400 font-bold text-base border-b border-white/10 pb-3">
              <Zap className="w-5 h-5" />
              <span>Core Professional Strengths</span>
            </div>

            <div className="space-y-4">
              {PORTFOLIO_DATA.about.strengths.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 group">
                  <div className="w-6 h-6 rounded-lg bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-100 group-hover:text-pink-300 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Technical Focus Areas */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-6 sm:p-7 rounded-2xl space-y-4"
          >
            <div className="flex items-center gap-2.5 text-cyan-400 font-bold text-base border-b border-white/10 pb-3">
              <Heart className="w-5 h-5" />
              <span>Key Passions & Interests</span>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {PORTFOLIO_DATA.about.interests.map((interest, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] border border-white/10 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300 transition-all hover:scale-105"
                >
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
