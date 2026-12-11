import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] },
});

const Education = () => (
  <section id="education" className="py-24" style={{ background: 'var(--color-surface)' }}>
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div {...fadeUp()} className="mb-14">
        <span className="section-label mb-4 inline-flex">Background</span>
        <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
          My <span className="text-gradient">Education</span>
        </h2>
      </motion.div>

      <div className="max-w-2xl">
        <motion.div {...fadeUp(0.08)} className="card p-6 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap size={18} style={{ color: 'var(--color-primary)' }} />
            <h3 className="font-display font-semibold text-sm" style={{ color: 'var(--color-text-2)' }}>Education</h3>
          </div>

          {/* Timeline item */}
          <div className="relative pl-5" style={{ borderLeft: '2px solid var(--color-border)' }}>
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full flex items-center justify-center"
              style={{ background: 'var(--color-primary)', boxShadow: '0 0 12px rgba(99,102,241,.5)' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono flex items-center gap-1" style={{ color: 'var(--color-text-3)' }}>
                <Calendar size={11} /> 2022 – 2026
              </span>
              <span className="badge badge-emerald text-xs">Current</span>
            </div>
            <h4 className="font-display font-bold text-base" style={{ color: 'var(--color-text)' }}>
              B.Tech — Computer Engineering
            </h4>
            <p className="text-sm mt-1" style={{ color: 'var(--color-text-2)' }}>
              Gujarat Technological University
            </p>
            <p className="text-sm mt-3 leading-relaxed" style={{ color: 'var(--color-text-3)' }}>
              Focused on software engineering, data structures, and algorithms. Active participant in
              hackathons and technical workshops. CGPA: <strong style={{ color: 'var(--color-text-2)' }}>8.5 / 10</strong>.
            </p>
          </div>

          {/* HSC */}
          <div className="relative pl-5" style={{ borderLeft: '2px solid var(--color-border)' }}>
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full flex items-center justify-center"
              style={{ background: 'var(--color-surface-2)', border: '2px solid var(--color-border-2)' }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--color-text-3)' }} />
            </div>
            <span className="text-xs font-mono flex items-center gap-1 mb-1" style={{ color: 'var(--color-text-3)' }}>
              <Calendar size={11} /> 2020 – 2022
            </span>
            <h4 className="font-display font-bold text-base" style={{ color: 'var(--color-text)' }}>
              Higher Secondary (Science)
            </h4>
            <p className="text-sm mt-1" style={{ color: 'var(--color-text-2)' }}>
              Gujarat State Board · Percentile: 85%
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Education;
