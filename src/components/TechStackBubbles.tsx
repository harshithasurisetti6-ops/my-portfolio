import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  Code2, Database, FileCode, Cpu, Boxes, Coffee,
  BrainCircuit, Activity, Flame, Network, Zap, Eye,
  TrendingUp, Sparkles, Bot, Layers, Share2, Mic,
  Cloud, HardDrive, Container, GitPullRequest, LineChart,
  Factory, Workflow, BarChart3, Sliders, GitBranch,
  Send, Terminal, CheckCircle2, Box
} from 'lucide-react';

// Icon Map
const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Code2, Database, FileCode, Cpu, Boxes, Coffee,
  BrainCircuit, Activity, Flame, Network, Zap, Eye,
  TrendingUp, Sparkles, Bot, Layers, Share2, Mic,
  Cloud, HardDrive, Container, GitPullRequest, LineChart,
  Factory, Workflow, BarChart3, Sliders, GitBranch,
  Send, Terminal, CheckCircle2, Box
};

export const TechStackBubbles: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');

  const categories = PORTFOLIO_DATA.skillsCategories;

  // Flatten all skills if 'all' is selected
  const allSkills = categories
    .filter(cat => cat.id !== 'all')
    .flatMap(cat => cat.skills || []);

  const activeCategory = categories.find(cat => cat.id === activeTab);
  const currentSkills = activeTab === 'all' ? allSkills : (activeCategory?.skills || []);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Section Title */}
      <div className="text-center space-y-3 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>SIGNATURE SKILLS MATRIX</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold"
        >
          Dynamic <span className="gradient-text-cyan">Tech Arsenal</span> & Ecosystem
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base"
        >
          Interactive floating technology bubbles spanning Generative AI, Cloud Infrastructure, Machine Learning, and Big Data Engineering.
        </motion.p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-14 max-w-4xl mx-auto">
        {categories.map((cat) => {
          const isSelected = activeTab === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                isSelected
                  ? 'text-cyan-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 bg-white/[0.03] hover:bg-white/[0.06] border border-white/5'
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="activeSkillTab"
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 border border-cyan-400/50 rounded-xl shadow-[0_0_15px_rgba(0,240,255,0.25)]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Floating Bubbles Canvas / Grid */}
      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5"
      >
        <AnimatePresence mode="popLayout">
          {currentSkills.map((skill, index) => {
            const IconComponent = iconMap[skill.icon] || Code2;
            // Generate gentle alternating floating offsets
            const floatDuration = 4 + (index % 4) * 0.8;
            const floatDelay = (index % 5) * 0.3;
            const yOffset = index % 2 === 0 ? -8 : 8;

            return (
              <motion.div
                key={`${skill.name}-${skill.category}`}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, yOffset, 0],
                }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{
                  layout: { duration: 0.3 },
                  opacity: { duration: 0.3 },
                  y: {
                    repeat: Infinity,
                    duration: floatDuration,
                    delay: floatDelay,
                    ease: 'easeInOut',
                  },
                }}
                whileHover={{
                  scale: 1.08,
                  y: -6,
                  transition: { duration: 0.2 },
                }}
                className="skill-bubble group relative p-4 rounded-2xl glass-card border border-white/10 hover:border-cyan-400/60 flex flex-col items-center justify-center text-center cursor-pointer shadow-lg overflow-hidden"
              >
                {/* Ambient Glow Background on Hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl blur-xl"
                  style={{ backgroundColor: skill.color }}
                />

                {/* Tech Icon Box */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110 shadow-inner"
                  style={{
                    backgroundColor: `${skill.color}15`,
                    borderColor: `${skill.color}40`,
                    borderWidth: '1px',
                  }}
                >
                  <IconComponent
                    className="w-6 h-6 transition-colors"
                    style={{ color: skill.color }}
                  />
                </div>

                {/* Skill Name */}
                <h4 className="text-sm font-semibold text-slate-100 group-hover:text-white tracking-wide">
                  {skill.name}
                </h4>

                {/* Skill Proficiency Badge */}
                <span className="text-[10px] font-mono text-slate-400 mt-1 uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/5 group-hover:border-cyan-400/30 group-hover:text-cyan-300 transition-colors">
                  {skill.level}
                </span>

                {/* Subtle Ripple/Sheen Line */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Exploration Footer Note */}
      <div className="mt-12 text-center">
        <span className="text-xs font-mono text-slate-500">
          * Floating bubbles continuously self-balance with real-time hover buoyancy & micro-interactions.
        </span>
      </div>
    </section>
  );
};
