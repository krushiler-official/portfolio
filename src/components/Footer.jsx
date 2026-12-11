import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer = () => (
  <footer className="py-8" style={{ borderTop: '1px solid var(--color-border)', background: 'var(--color-surface)' }}>
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="font-display font-bold text-lg tracking-tight"
        style={{ color: 'var(--color-text)' }}
        aria-label="Back to top"
      >
        KP<span style={{ color: 'var(--color-primary)' }}>.</span>
      </button>

      <p className="text-xs order-last sm:order-none" style={{ color: 'var(--color-text-3)' }}>
        © {new Date().getFullYear()} Krushil Prajapati · Built with React &amp; Tailwind CSS
      </p>

      <div className="flex items-center gap-2">
        <a href="https://github.com/krushiler-official" target="_blank" rel="noreferrer" className="btn-icon" aria-label="GitHub">
          <Github size={15} />
        </a>
        <a href="https://linkedin.com/in/krushil-prajapati" target="_blank" rel="noreferrer" className="btn-icon" aria-label="LinkedIn">
          <Linkedin size={15} />
        </a>
        <a href="mailto:krushilprajapati.er@gmail.com" className="btn-icon" aria-label="Email">
          <Mail size={15} />
        </a>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="btn-icon ml-1"
          aria-label="Back to top"
        >
          <ArrowUp size={15} />
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
