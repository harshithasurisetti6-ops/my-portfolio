import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Trophy, Award, Mic2, GraduationCap, Star, Sparkles } from 'lucide-react';

const achievementIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Trophy,
  Award,
  Mic2,
  GraduationCap,
  Star,
};

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10">
      {/* Header */}
      <div className="text-center space-y-3 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono"
        >
          <Trophy className="w-3.5 h-3.5" />
          <span>HONORS & RECOGNITION</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold"
        >
          Notable <span className="gradient-text-gold">Achievements</span> & Badges
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base"
        >
          Competitive rankings, hackathon recognitions, and academic distinctions earned throughout my journey.
        </motion.p>
      </div>

      {/* Glowing Achievement Cards Grid */}
      <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
        {PORTFOLIO_DATA.achievements.map((ach, index) => {
          const Icon = achievementIconMap[ach.iconName] || Trophy;

          return (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 hover:border-amber-400/50 transition-all duration-300 relative group overflow-hidden shadow-xl"
            >
              {/* Gold Ambient Glow on Hover */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="flex items-start gap-5">
                {/* Icon Box */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>

                <div className="space-y-2 flex-grow">
                  {/* Badge & Year */}
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-amber-400 font-semibold uppercase tracking-wide">
                      {ach.highlight}
                    </span>
                    <span className="text-slate-400 bg-white/[0.04] px-2.5 py-0.5 rounded-full border border-white/5">
                      {ach.year}
                    </span>
                  </div>

                  {/* Title with Metric */}
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                      {ach.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                    {ach.description}
                  </p>
                </div>
              </div>

              {/* Bottom Metric Pill */}
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-1.5 text-amber-300">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>Verified Distinction</span>
                </div>
                <span className="text-slate-400">Score: {ach.metric}{ach.suffix}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
