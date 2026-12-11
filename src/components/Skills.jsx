import { motion } from 'framer-motion';
import { Monitor, Database, Code2, Wrench, Brain } from 'lucide-react';
import skillsData from '../data/skills.json';
import Reveal from './Reveal';
import SkillRadar from './SkillRadar';

const categories = [
  { key: 'frontend',  label: 'Frontend',      icon: <Monitor size={15} />, color: 'var(--color-primary)'   },
  { key: 'backend',   label: 'Backend & DB',   icon: <Database size={15} />, color: 'var(--color-secondary)' },
  { key: 'languages', label: 'Languages',      icon: <Code2 size={15} />,   color: '#34d399'                },
  { key: 'tools',     label: 'Tools & DevOps', icon: <Wrench size={15} />,  color: '#fb923c'                },
];

const aiSkills = skillsData.ai;

const SkillChip = ({ name, delay = 0 }) => (
  <motion.span
    initial={{ opacity: 0, scale: 0.88 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.3, delay, ease: [0.16, 1, 0.3, 1] }}
    whileHover={{ y: -2, borderColor: 'rgba(99,102,241,.5)', color: 'var(--color-text)' }}
    className="skill-chip cursor-default"
    style={{ display: 'inline-flex' }}
  >
    {name}
  </motion.span>
);

const SkillGroup = ({ label, icon, color, skills, delay }) => (
  <div>
    <div className="flex items-center gap-2 mb-2">
      <span style={{ color }}>{icon}</span>
      <h4 className="font-display font-semibold text-xs uppercase tracking-wider" style={{ color: 'var(--color-text-3)' }}>
        {label}
      </h4>
    </div>
    <div className="flex flex-wrap gap-1.5">
      {skills.map((s, i) => (
        <SkillChip key={s.name} name={s.name} delay={delay + i * 0.04} />
      ))}
    </div>
  </div>
);

const Skills = () => (
  <section id="skills" className="py-24" style={{ background: 'var(--color-surface)' }}>
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Heading */}
      <Reveal className="mb-14">
        <span className="section-label mb-4 inline-flex">Skills</span>
        <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
          Technical <span className="text-gradient">stack</span>
        </h2>
        <p className="mt-3 text-base max-w-xl" style={{ color: 'var(--color-text-2)' }}>
          Technologies I use to build products — from pixel-perfect UIs to scalable backends and AI integrations.
        </p>
      </Reveal>

      {/* Two-column: radar left, chips right */}
      <div className="grid lg:grid-cols-2 gap-8 items-start">

        {/* Left — radar */}
        <Reveal delay={0.08}>
          <SkillRadar />
        </Reveal>

        {/* Right — grouped chips */}
        <Reveal delay={0.16} className="card p-6 space-y-6">
          {categories.map((cat, i) => (
            <SkillGroup
              key={cat.key}
              label={cat.label}
              icon={cat.icon}
              color={cat.color}
              skills={skillsData[cat.key]}
              delay={0.16 + i * 0.06}
            />
          ))}

          {/* AI / ML */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Brain size={15} style={{ color: '#e879f9' }} />
              <h4 className="font-display font-semibold text-xs uppercase tracking-wider" style={{ color: 'var(--color-text-3)' }}>
                AI / ML
              </h4>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {aiSkills.map((s, i) => (
                <SkillChip key={s.name} name={s.name} delay={0.4 + i * 0.04} />
              ))}
            </div>
          </div>
        </Reveal>

      </div>
    </div>
  </section>
);

export default Skills;
