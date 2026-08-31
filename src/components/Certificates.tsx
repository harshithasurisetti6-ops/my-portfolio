import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA, Certificate } from '../data/portfolioData';
import { Award, ExternalLink, CheckCircle2, ShieldCheck, Sparkles, RotateCw } from 'lucide-react';

export const Certificates: React.FC = () => {
  const [flippedCardId, setFlippedCardId] = useState<string | null>(null);

  const toggleFlip = (id: string) => {
    setFlippedCardId(prev => (prev === id ? null : id));
  };

  return (
    <section id="certificates" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Header */}
      <div className="text-center space-y-3 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono"
        >
          <Award className="w-3.5 h-3.5" />
          <span>CREDENTIALS & VERIFICATION</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold"
        >
          Industry <span className="gradient-text-cyan">Certifications</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base"
        >
          Hover or tap on any card to flip and reveal credential IDs, verified skills, and validation links.
        </motion.p>
      </div>

      {/* 3D Flip Card Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 perspective-1000">
        {PORTFOLIO_DATA.certificates.map((cert, index) => {
          const isFlipped = flippedCardId === cert.id;

          return (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-80 w-full cursor-pointer select-none group"
              onClick={() => toggleFlip(cert.id)}
            >
              {/* Card Container with 3D Flip Transition */}
              <div
                className={`relative w-full h-full duration-700 transform-style-preserve-3d transition-transform ${
                  isFlipped ? 'rotate-y-180' : 'group-hover:[transform:rotateY(180deg)]'
                }`}
              >
                {/* FRONT OF CARD */}
                <div className="absolute inset-0 w-full h-full backface-hidden glass-card rounded-3xl p-6 flex flex-col justify-between border border-white/10 group-hover:border-cyan-400/50 shadow-xl overflow-hidden">
                  {/* Glowing Top Ambient */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl opacity-15"
                    style={{ backgroundColor: cert.color }}
                  />

                  {/* Header Row */}
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-white/[0.04] border border-white/10 text-cyan-300">
                      {cert.category}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] font-mono text-slate-400">
                      <RotateCw className="w-3 h-3 text-cyan-400 animate-spin-slow" />
                      <span>Flip</span>
                    </div>
                  </div>

                  {/* Title & Issuer */}
                  <div className="space-y-3 my-auto">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-400 shadow-inner">
                      <Award className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug group-hover:text-cyan-300 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-sm font-medium text-slate-300">
                      Issuer: <span className="text-cyan-400">{cert.issuer}</span>
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs font-mono text-slate-400">
                    <span>Issued: {cert.issueDate}</span>
                    <span className="text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  </div>
                </div>

                {/* BACK OF CARD (Flipped) */}
                <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-[#0b0f19] rounded-3xl p-6 flex flex-col justify-between border border-cyan-400/60 shadow-[0_0_30px_rgba(0,240,255,0.2)] overflow-hidden">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                      <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                        Credential Details
                      </span>
                      <span className="text-xs font-mono text-slate-400">{cert.issueDate}</span>
                    </div>

                    <h4 className="text-sm font-bold text-white mb-2">
                      {cert.title}
                    </h4>

                    {cert.credentialId && (
                      <p className="text-xs font-mono text-slate-400 mb-4">
                        ID: <span className="text-cyan-300">{cert.credentialId}</span>
                      </p>
                    )}

                    <div className="space-y-2">
                      <span className="text-[11px] font-mono text-slate-400 uppercase">
                        Validated Skills:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {cert.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-cyan-500/10 border border-cyan-500/30 text-cyan-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-glow-cyan transition-all"
                    >
                      <span>Verify Certificate</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
