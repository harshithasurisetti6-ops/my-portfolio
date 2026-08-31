import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { FolderGit2, Award, Sparkles, GraduationCap } from 'lucide-react';

export const StatsBar: React.FC = () => {
  const icons = [FolderGit2, GraduationCap, Award, Sparkles];

  return (
    <section id="stats" className="py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="glass-card p-6 sm:p-8 rounded-3xl grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10"
      >
        {PORTFOLIO_DATA.stats.map((stat, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div
              key={stat.label}
              className={`flex flex-col items-center text-center ${
                i > 1 ? 'pt-6 md:pt-0' : i === 1 ? 'pt-6 sm:pt-0' : ''
              } ${i > 0 ? 'md:pl-6' : ''}`}
            >
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-3 text-cyan-400">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex items-baseline gap-0.5">
                <span className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent font-mono">
                  {stat.value}
                </span>
                <span className="text-lg font-bold text-cyan-400 font-mono">
                  {stat.suffix}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-slate-200 mt-1">{stat.label}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{stat.description}</p>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
};
