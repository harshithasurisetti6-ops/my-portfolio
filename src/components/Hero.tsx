import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, Mail, Sparkles, CheckCircle2, ChevronDown, Github, Linkedin, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { fireConfetti } from '../utils/confetti';

export const Hero: React.FC = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [ripplePos, setRipplePos] = useState<{ x: number; y: number } | null>(null);

  const roles = PORTFOLIO_DATA.personal.roleTitles;

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      setTypingSpeed(100);
    } else {
      timeout = setTimeout(() => {
        const nextText = isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1);
        setDisplayText(nextText);
        setTypingSpeed(isDeleting ? 40 : 100);
      }, typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRoleIndex, roles, typingSpeed]);

  const handleDownloadClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipplePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });

    fireConfetti({ count: 90, originY: 0.6 });

    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
      setRipplePos(null);
    }, 3500);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden"
    >
      {/* Background Animated Gradient Blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-blob pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl animate-blob animation-delay-2000 pointer-events-none" />
      <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-blob animation-delay-4000 pointer-events-none" />

      {/* Main Hero Container */}
      <div className="max-w-4xl mx-auto flex flex-col items-center z-10">

        {/* Small Professional Photo with Glowing Multi-Ring Border */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: -20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative mb-8 group"
        >
          {/* Outer Multi-layered Glowing Pulse Ring */}
          <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full blur-md opacity-70 group-hover:opacity-100 group-hover:blur-lg transition duration-500 animate-spin-slow" />
          
          <div className="relative p-1.5 rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 shadow-2xl">
            <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 border-[#0b0f19] bg-surface-100 relative">
              <img
                src={PORTFOLIO_DATA.personal.avatarUrl}
                alt={PORTFOLIO_DATA.personal.fullName}
                className="w-full h-full object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80";
                }}
              />
            </div>
          </div>

          {/* Active Status Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
            className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-100/90 border border-cyan-400/40 shadow-[0_0_15px_rgba(0,240,255,0.3)] backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-semibold tracking-wide text-slate-200">
              Open to Opportunities
            </span>
          </motion.div>
        </motion.div>

        {/* Hello & Name Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-cyan-300 text-xs font-mono tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>HELLO WORLD, I'M</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
              {PORTFOLIO_DATA.personal.name}
            </span>
          </h1>

          {/* Animated Cycling Typing Text */}
          <div className="h-12 flex items-center justify-center">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold font-mono">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {displayText}
              </span>
              <span className="inline-block w-0.5 h-7 ml-1 bg-cyan-400 animate-pulse align-middle" />
            </div>
          </div>

          {/* Short Profile Intro */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            {PORTFOLIO_DATA.personal.tagline}
          </p>
        </motion.div>

        {/* 3 Premium Hero CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-8"
        >
          {/* CTA 1: View Projects */}
          <a
            href="#projects"
            className="btn-magnetic group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)] transition-all duration-300"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* CTA 2: Contact Me */}
          <a
            href="#contact"
            className="btn-magnetic group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm bg-surface-100/80 border border-white/15 text-slate-200 hover:text-white hover:border-purple-400/60 hover:bg-surface-200/80 transition-all duration-300 shadow-glass"
          >
            <Mail className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
            <span>Contact Me</span>
          </a>

          {/* CTA 3: Download Resume */}
          <a
            href={PORTFOLIO_DATA.personal.resumeUrl}
            download="Surisetti_Harshitha_Resume.pdf"
            onClick={handleDownloadClick}
            className="btn-magnetic group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 text-white shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:shadow-[0_0_35px_rgba(236,72,153,0.6)] transition-all duration-300 overflow-hidden"
          >
            {/* Ripple Click Feedback Element */}
            {ripplePos && (
              <span
                className="absolute bg-white/40 rounded-full pointer-events-none animate-ping"
                style={{
                  left: ripplePos.x - 10,
                  top: ripplePos.y - 10,
                  width: 20,
                  height: 20,
                }}
              />
            )}

            {downloadSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-white animate-bounce" />
                <span>Resume Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                <span>Download Resume</span>
              </>
            )}
          </a>
        </motion.div>

        {/* Social Links Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex items-center gap-4 mt-8 text-slate-400"
        >
          <a
            href={PORTFOLIO_DATA.personal.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 hover:text-cyan-400 transition-all hover:scale-110"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PORTFOLIO_DATA.personal.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-purple-400/50 hover:text-purple-400 transition-all hover:scale-110"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PORTFOLIO_DATA.personal.email}`}
            className="p-2.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-pink-400/50 hover:text-pink-400 transition-all hover:scale-110"
            aria-label="Send Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Floating Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 flex flex-col items-center gap-2"
        >
          <a
            href="#stats"
            className="group flex flex-col items-center text-slate-500 hover:text-cyan-400 transition-colors"
          >
            <span className="text-[11px] font-mono uppercase tracking-widest text-slate-500 group-hover:text-cyan-400 transition-colors">
              Scroll Down
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
              className="w-5 h-8 rounded-full border-2 border-slate-700 group-hover:border-cyan-400/60 p-1 flex justify-center mt-1 transition-colors"
            >
              <motion.div className="w-1 h-1.5 rounded-full bg-cyan-400" />
            </motion.div>
          </a>
        </motion.div>

      </div>
    </section>
  );
};
