import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { Github, ExternalLink, Sparkles, Layers, ArrowUpRight, ShieldCheck, Terminal, Cpu, Database, BarChart3 } from 'lucide-react';

export const FeaturedProjects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const categories = ['All', 'GenAI', 'MLOps / ML', 'Data Analytics', 'Web Apps'];

  const filteredProjects = filterCategory === 'All'
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter(p => p.category === filterCategory);

  // Dynamic visual illustrations for project cards
  const renderProjectVisual = (project: Project) => {
    if (project.id === 'medimate-ai') {
      return (
        <div className="w-full h-full bg-gradient-to-br from-cyan-950/40 via-surface-100 to-blue-950/40 p-6 flex flex-col justify-between relative overflow-hidden rounded-2xl border border-cyan-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="text-[11px] font-mono text-cyan-400/80 ml-2">medimate-ai · live copilot</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              FASTAPI + QDRANT
            </span>
          </div>

          <div className="space-y-2 py-4 font-mono text-xs text-slate-300">
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <p className="text-cyan-300 font-semibold">&gt; Whisper Audio Ingestion: [200 OK]</p>
              <p className="text-slate-400">&gt; Vector Search: Clinical Guidelines Retrieved (0.92 cosine)</p>
              <p className="text-purple-300">&gt; SOAP Note Generation: [Draft Mode: Ready for MD]</p>
              <p className="text-emerald-400">&gt; ICD-10 Match: I10 (Essential Hypertension) - 98% Conf</p>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-white/10 pt-3">
            <span>🛡️ RxNav Safety Check: PASS</span>
            <span className="text-cyan-400">18/18 Tests Passing</span>
          </div>
        </div>
      );
    }

    if (project.id === 'solarcast-mlops') {
      return (
        <div className="w-full h-full bg-gradient-to-br from-purple-950/40 via-surface-100 to-indigo-950/40 p-6 flex flex-col justify-between relative overflow-hidden rounded-2xl border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-purple-400 animate-pulse" />
              <span className="text-[11px] font-mono text-purple-300">SolarCast v2.0 · ERA5 Climate MLOps</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/40">
              AWS EC2 · GRAFANA
            </span>
          </div>

          <div className="space-y-2 py-3 font-mono text-xs">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Regional Models:</span>
                <span className="text-cyan-300">North | South | East | West</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Inference Latency:</span>
                <span className="text-emerald-400">38ms (FastAPI REST)</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Prometheus Telemetry:</span>
                <span className="text-purple-300">Port 9090 [Active Scrapes]</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-white/10 pt-3">
            <span>⚡ RandomForest Ensemble</span>
            <span className="text-purple-400">CI/CD Dockerized</span>
          </div>
        </div>
      );
    }

    if (project.id === 'ats-resume-bot') {
      return (
        <div className="w-full h-full bg-gradient-to-br from-pink-950/40 via-surface-100 to-purple-950/40 p-6 flex flex-col justify-between relative overflow-hidden rounded-2xl border border-pink-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-pink-400 animate-ping" />
              <span className="text-[11px] font-mono text-pink-300">ATS Bot · Gemini GenAI Hybrid</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-pink-500/20 text-pink-300 border border-pink-500/40">
              TELEGRAM API
            </span>
          </div>

          <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1.5 font-mono text-xs text-slate-300 my-2">
            <p className="text-pink-300">&gt; Parsed PDF: 70+ Technical Skill Tokens</p>
            <p className="text-cyan-300">&gt; Match Score: 94% Selection Probability</p>
            <p className="text-slate-400">&gt; Gemini Insights: Optimized ATS Keywords added</p>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-white/10 pt-3">
            <span>🤖 Zero-Hallucination Core</span>
            <span className="text-pink-400">Sub-2s Response</span>
          </div>
        </div>
      );
    }

    if (project.id === 'sales-forecasting-bi') {
      return (
        <div className="w-full h-full bg-gradient-to-br from-blue-950/40 via-surface-100 to-cyan-950/40 p-6 flex flex-col justify-between relative overflow-hidden rounded-2xl border border-blue-500/20">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono text-blue-300">Executive BI · 10,000+ Transactions</span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-blue-500/20 text-blue-300 border border-blue-500/40">
              PROPHET + POWER BI
            </span>
          </div>

          <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1.5 font-mono text-xs text-slate-300 my-2">
            <p className="text-blue-300">&gt; 4-Year Superstore Dataset Cleansed</p>
            <p className="text-cyan-300">&gt; RFM Customer Segmentation: 4 Clusters</p>
            <p className="text-emerald-400">&gt; 6-Month Prophet Forecast: R² = 0.91</p>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-white/10 pt-3">
            <span>📈 Profit Elasticity Matrix</span>
            <span className="text-blue-400">SQL Reporting</span>
          </div>
        </div>
      );
    }

    // Default Web App Visual
    return (
      <div className="w-full h-full bg-gradient-to-br from-slate-900 via-surface-100 to-cyan-950/30 p-6 flex flex-col justify-between relative overflow-hidden rounded-2xl border border-white/10">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono text-slate-300">{project.title}</span>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/10 text-slate-300">
            {project.category}
          </span>
        </div>
        <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs text-slate-300 font-mono">
          <p className="text-cyan-300">&gt; Responsive Web Architecture</p>
          <p className="text-slate-400 mt-1">&gt; {project.tagline}</p>
        </div>
        <div className="text-[11px] font-mono text-cyan-400 border-t border-white/10 pt-3">
          Interactive Web Platform
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Section Header */}
      <div className="text-center space-y-3 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-mono"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>PORTFOLIO SHOWCASE</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold"
        >
          Featured <span className="gradient-text-purple">Projects</span> & Engineering Feats
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base"
        >
          Deep dive into production-ready Generative AI copilots, distributed MLOps pipelines, and intelligent business analytics.
        </motion.p>
      </div>

      {/* Filter Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
        {categories.map((cat) => {
          const isSelected = filterCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                isSelected
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                  : 'bg-white/[0.04] text-slate-400 hover:text-slate-200 hover:bg-white/[0.08] border border-white/5'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Projects Showcase Cards with Alternate Layouts */}
      <div className="space-y-12">
        {filteredProjects.map((project, index) => {
          const isEven = index % 2 === 0;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="glass-card p-6 sm:p-8 lg:p-10 rounded-3xl border border-white/10 hover:border-cyan-400/50 transition-all duration-300 relative group overflow-hidden shadow-2xl"
            >
              {/* Glowing Corner Aura */}
              <div
                className="absolute -top-32 -right-32 w-64 h-64 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
                style={{ backgroundColor: project.accentColor }}
              />

              <div className={`grid lg:grid-cols-12 gap-8 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                
                {/* Visual Simulation Screen (5 cols) */}
                <div className={`lg:col-span-5 ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                  <div className="h-64 sm:h-72 w-full rounded-2xl overflow-hidden shadow-inner group-hover:scale-[1.02] transition-transform duration-500">
                    {renderProjectVisual(project)}
                  </div>
                </div>

                {/* Content & Details (7 cols) */}
                <div className={`lg:col-span-7 space-y-5 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                  
                  {/* Badge & Category */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-purple-500/10 border border-purple-500/30 text-purple-300">
                      {project.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-slate-400 mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Metrics Badges */}
                  <div className="grid sm:grid-cols-2 gap-2 pt-1">
                    {project.metrics.slice(0, 2).map((m, i) => (
                      <div key={i} className="flex items-center gap-2 p-2 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-cyan-300 font-mono">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                        <span className="truncate">{m}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/[0.04] border border-white/10 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="px-2 py-1 rounded-lg text-xs font-medium text-slate-500 font-mono">
                        +{project.technologies.length - 5} more
                      </span>
                    )}
                  </div>

                  {/* CTA Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/10">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white/10 hover:bg-cyan-500/20 text-white hover:text-cyan-300 border border-white/10 hover:border-cyan-400/40 transition-all flex items-center gap-2"
                    >
                      <Layers className="w-4 h-4" />
                      <span>Project Deep Dive</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                      aria-label="View Source Code on GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-glow-cyan hover:opacity-90 transition-all"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                </div>

              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Project Deep Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
