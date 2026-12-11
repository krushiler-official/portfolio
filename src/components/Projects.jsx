import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import projectsData from '../data/projects.json';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] },
});

// Map project ids to categories
const categoryMap = {
  1: 'Full Stack',
  2: 'Full Stack',
  3: 'Client Work',
  4: 'Full Stack',
  5: 'Full Stack',
};

const filters = ['All', 'Full Stack', 'Client Work'];

const ProjectCard = ({ project, index }) => (
  <motion.article
    {...fadeUp(index * 0.07)}
    className="card group flex flex-col overflow-hidden"
  >
    {/* Image */}
    <div className="relative overflow-hidden aspect-video bg-surface-2">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      {/* Overlay links */}
      <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'rgba(9,9,11,.75)', backdropFilter: 'blur(4px)' }}>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="btn btn-ghost py-2 px-4 text-sm"
          aria-label={`${project.title} GitHub`}
        >
          <Github size={15} /> Code
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary py-2 px-4 text-sm"
            aria-label={`${project.title} live demo`}
          >
            <ExternalLink size={15} /> Live
          </a>
        )}
      </div>
    </div>

    {/* Content */}
    <div className="flex flex-col flex-1 p-5">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-display font-bold text-base leading-snug" style={{ color: 'var(--color-text)' }}>
          {project.title}
        </h3>
        <a
          href={project.demo || project.github}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 mt-0.5 transition-colors"
          style={{ color: 'var(--color-text-3)' }}
          aria-label={`Open ${project.title}`}
        >
          <ArrowUpRight size={16} />
        </a>
      </div>
      <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: 'var(--color-text-2)' }}>
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {project.tech.map(t => (
          <span key={t} className="badge">{t}</span>
        ))}
      </div>
    </div>
  </motion.article>
);

const Projects = () => {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? projectsData
    : projectsData.filter(p => categoryMap[p.id] === active);

  return (
    <section id="projects" className="py-24" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div {...fadeUp()} className="mb-10">
          <span className="section-label mb-4 inline-flex">Projects</span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
              Things I've <span className="text-gradient">built</span>
            </h2>
            {/* Filters */}
            <div className="flex gap-2 flex-wrap">
              {filters.map(f => (
                <button
                  key={f}
                  onClick={() => setActive(f)}
                  className="btn text-sm py-1.5 px-4 transition-all"
                  style={
                    active === f
                      ? { background: 'var(--color-primary)', color: '#fff', border: 'none' }
                      : { background: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text-2)' }
                  }
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
