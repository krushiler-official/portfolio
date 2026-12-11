import { useRef, useCallback } from 'react';
import { motion, useMotionValue, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import profile from '../assets/images/profile.png';
import AuroraBackground from './AuroraBackground';
import MagneticButton from './MagneticButton';

/* ── Staggered word reveal ─────────────────────────────────── */
// Tweak: change `stagger` (s) or `y` (px) for different feel
const WordReveal = ({ text, className = '', stagger = 0.08, baseDelay = 0 }) => {
  const words = text.split(' ');
  return (
    <span className={className} style={{ display: 'inline' }}>
      {words.map((word, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', marginRight: '0.28em' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.6, delay: baseDelay + i * stagger, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

/* ── Floating tech icons ───────────────────────────────────── */
// Tweak: adjust `positions` array or `animationDuration` per icon
const TECH_ICONS = [
  { label: 'React',  emoji: '⚛️',  top: '18%', left: '72%', size: 40, dur: '6s',  delay: '0s'   },
  { label: 'Node',   emoji: '🟢',  top: '55%', left: '78%', size: 36, dur: '8s',  delay: '-2s'  },
  { label: 'Python', emoji: '🐍',  top: '75%', left: '65%', size: 34, dur: '7s',  delay: '-4s'  },
  { label: 'DB',     emoji: '🗄️',  top: '25%', left: '85%', size: 32, dur: '9s',  delay: '-1s'  },
  { label: 'AI',     emoji: '🤖',  top: '65%', left: '85%', size: 36, dur: '10s', delay: '-5s'  },
  { label: 'Git',    emoji: '🔀',  top: '40%', left: '75%', size: 30, dur: '7.5s',delay: '-3s'  },
];

const FloatingIcons = ({ mouseX, mouseY }) => {
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

  return (
    <>
      {TECH_ICONS.map((icon) => {
        // Parallax depth: each icon moves slightly with mouse
        const depth = 0.015;
        return (
          <motion.div
            key={icon.label}
            className="float-icon"
            aria-hidden="true"
            style={{
              top: icon.top,
              left: icon.left,
              width: icon.size,
              height: icon.size,
              fontSize: icon.size * 0.5,
              animationDuration: icon.dur,
              animationDelay: icon.delay,
              x: (!isTouch && !prefersReduced) ? useTransform(mouseX, [-0.5, 0.5], [-icon.size * depth * 60, icon.size * depth * 60]) : 0,
              y: (!isTouch && !prefersReduced) ? useTransform(mouseY, [-0.5, 0.5], [-icon.size * depth * 40, icon.size * depth * 40]) : 0,
            }}
          >
            {icon.emoji}
          </motion.div>
        );
      })}
    </>
  );
};

/* ── Typewriter with gradient cursor ──────────────────────── */
const ROLES = ['Full Stack Developer', 'AI Integrations', 'Frontend Engineer', 'Founding Engineer'];

const TypewriterRole = () => {
  // Simple CSS-only typewriter via animation — no extra lib needed
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
      <motion.span
        key="role"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ color: 'var(--color-text-2)', fontWeight: 500 }}
      >
        {/* We cycle through roles with a simple interval */}
        <RoleCycler roles={ROLES} />
      </motion.span>
      {/* Gradient blinking cursor */}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 1, repeat: Infinity, ease: 'steps(1)' }}
        style={{
          display: 'inline-block',
          width: '2px',
          height: '1.1em',
          borderRadius: '1px',
          background: 'linear-gradient(180deg, var(--color-primary), var(--color-secondary))',
          verticalAlign: 'middle',
          marginLeft: '2px',
        }}
      />
    </span>
  );
};

import { useState, useEffect } from 'react';

const RoleCycler = ({ roles }) => {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = roles[idx];
    let timeout;
    if (!deleting && displayed.length < full.length) {
      // Typing — tweak speed here (ms per character)
      timeout = setTimeout(() => setDisplayed(full.slice(0, displayed.length + 1)), 55);
    } else if (!deleting && displayed.length === full.length) {
      // Pause before deleting
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      // Deleting
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIdx((idx + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, idx, roles]);

  return <>{displayed}</>;
};

/* ── Hero ──────────────────────────────────────────────────── */
const Hero = () => {
  const sectionRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();

  const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

  const onMouseMove = useCallback((e) => {
    if (isTouch) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }, [isTouch, mouseX, mouseY]);

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dots pt-24 pb-16"
      style={{ background: 'var(--color-bg)' }}
    >
      <AuroraBackground />

      {/* Floating icons — desktop only */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none" style={{ zIndex: 2 }}>
        <FloatingIcons mouseX={mouseX} mouseY={mouseY} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — copy */}
        <div>
          {/* Status badge with ping ring */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6"
          >
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
              style={{ background: 'rgba(16,185,129,.08)', border: '1px solid rgba(16,185,129,.25)', color: '#34d399' }}
            >
              {/* Ping ring */}
              <span style={{ position: 'relative', display: 'inline-flex', width: 8, height: 8 }}>
                <span style={{
                  position: 'absolute', inset: 0, borderRadius: '50%',
                  background: 'rgba(16,185,129,.5)',
                  animation: 'ping-ring 1.5s cubic-bezier(0,0,.2,1) infinite',
                }} />
                <span className="dot-live" style={{ position: 'relative' }} />
              </span>
              Open to work · Founding engineer roles
            </span>
          </motion.div>

          {/* Headline — word mask reveal */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-3 leading-[1.1]">
            <WordReveal text="Full Stack & AI" baseDelay={0.2} />
            <br />
            <span className="text-gradient">
              <WordReveal text="Developer" baseDelay={0.45} />
            </span>
          </h1>

          {/* Typewriter role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-base sm:text-lg mb-6 h-7"
          >
            <TypewriterRole />
          </motion.div>

          {/* Value statement */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg mb-8 max-w-lg leading-relaxed"
            style={{ color: 'var(--color-text-2)' }}
          >
            I'm <strong style={{ color: 'var(--color-text)' }}>Krushil Prajapati</strong> — a final-year
            Computer Engineering student who ships full-stack products with clean UX and AI integrations.
            Based in Ahmedabad, graduating 2026.
          </motion.p>

          {/* CTAs — magnetic */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <MagneticButton>
              <a href="#projects" className="btn btn-primary">
                View Projects <ArrowRight size={15} />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a href="/resume.pdf" download="Krushil_Prajapati_Resume.pdf" className="btn btn-ghost">
                <Download size={15} /> Download Resume
              </a>
            </MagneticButton>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="flex items-center gap-3"
          >
            <a href="https://github.com/krushiler-official" target="_blank" rel="noreferrer" className="btn-icon" aria-label="GitHub">
              <Github size={16} />
            </a>
            <a href="https://linkedin.com/in/krushil-prajapati" target="_blank" rel="noreferrer" className="btn-icon" aria-label="LinkedIn">
              <Linkedin size={16} />
            </a>
            <a href="mailto:krushilprajapati.er@gmail.com" className="btn-icon" aria-label="Email">
              <Mail size={16} />
            </a>
            <span className="ml-2 flex items-center gap-1.5 text-xs" style={{ color: 'var(--color-text-3)' }}>
              <MapPin size={12} /> Ahmedabad, India
            </span>
          </motion.div>
        </div>

        {/* Right — profile card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">
            <div
              className="absolute inset-0 rounded-3xl opacity-60 pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, rgba(99,102,241,.3), rgba(167,139,250,.2))',
                filter: 'blur(32px)',
                transform: 'scale(1.1)',
              }}
            />
            <div
              className="relative w-72 sm:w-80 rounded-3xl overflow-hidden"
              style={{ border: '1px solid var(--color-border)', background: 'var(--color-surface)' }}
            >
              <div className="aspect-square overflow-hidden">
                <motion.img
                  src={profile}
                  alt="Krushil Prajapati — Full Stack & AI Developer"
                  className="w-full h-full object-cover"
                  loading="eager"
                  animate={shouldReduceMotion ? { scale: 1 } : { scale: [1, 1.06, 1] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
              <div className="px-5 py-4" style={{ borderTop: '1px solid var(--color-border)' }}>
                <p className="font-display font-bold text-base" style={{ color: 'var(--color-text)' }}>Krushil Prajapati</p>
                <p className="text-sm mt-0.5" style={{ color: 'var(--color-text-3)' }}>Full Stack &amp; AI Developer</p>
                <div className="flex gap-2 mt-3">
                  <span className="badge badge-primary">React</span>
                  <span className="badge badge-primary">Node.js</span>
                  <span className="badge badge-primary">Python</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        style={{ color: 'var(--color-text-3)', zIndex: 10 }}
      >
        <div className="w-5 h-8 rounded-full flex justify-center pt-1.5" style={{ border: '1px solid var(--color-border)' }}>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="w-1 h-1 rounded-full"
            style={{ background: 'var(--color-primary)' }}
          />
        </div>
      </motion.a>

      {/* Ping ring keyframe — injected inline to avoid extra CSS file */}
      <style>{`
        @keyframes ping-ring {
          75%, 100% { transform: scale(2.2); opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
