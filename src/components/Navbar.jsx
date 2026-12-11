import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { name: 'About',     href: '#about' },
  { name: 'Skills',    href: '#skills' },
  { name: 'Projects',  href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact',   href: '#contact' },
];

const useActiveSection = () => {
  const [active, setActive] = useState('');
  useEffect(() => {
    const ids = links.map(l => l.href.slice(1));
    const observer = new IntersectionObserver(
      entries => { entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }); },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return active;
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full max-w-4xl transition-all duration-300 ${scrolled ? 'navbar-pill' : 'bg-transparent border border-transparent'}`}
        style={{ borderRadius: '9999px' }}
      >
        <div className="flex items-center justify-between px-5 py-2.5">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display font-bold text-lg tracking-tight text-white focus-visible:outline-none"
            aria-label="Back to top"
          >
            KP<span style={{ color: 'var(--color-primary)' }}>.</span>
          </button>

          {/* Desktop links — layoutId sliding pill */}
          <div className="hidden md:flex items-center gap-0.5" style={{ position: 'relative' }}>
            {links.map(l => {
              const isActive = active === l.href.slice(1);
              return (
                <a
                  key={l.name}
                  href={l.href}
                  className="relative px-3 py-1.5 text-sm font-medium rounded-full z-10"
                  style={{
                    color: isActive ? 'var(--color-text)' : 'var(--color-text-3)',
                    transition: 'color 150ms',
                  }}
                >
                  {/* Sliding background pill */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '9999px',
                        background: 'var(--color-surface-2)',
                        border: '1px solid var(--color-border)',
                        zIndex: -1,
                      }}
                    />
                  )}
                  {l.name}
                </a>
              );
            })}
          </div>

          {/* Desktop right */}
          <div className="hidden md:flex items-center gap-2">
            <a href="https://github.com/krushiler-official" target="_blank" rel="noreferrer" className="btn-icon" aria-label="GitHub">
              <Github size={15} />
            </a>
            <a href="https://linkedin.com/in/krushil-prajapati" target="_blank" rel="noreferrer" className="btn-icon" aria-label="LinkedIn">
              <Linkedin size={15} />
            </a>
            <a href="/resume.pdf" download="Krushil_Prajapati_Resume.pdf" className="btn btn-primary py-1.5 px-4 text-sm ml-1">
              <Download size={14} /> Resume
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden btn-icon"
            onClick={() => setOpen(o => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                style={{ display: 'flex' }}
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-4 right-4 rounded-2xl p-4 z-50"
            style={{ background: 'rgba(17,17,19,.97)', border: '1px solid var(--color-border)', backdropFilter: 'blur(20px)' }}
          >
            <nav className="flex flex-col gap-1 mb-4">
              {links.map((l, i) => (
                <motion.a
                  key={l.name}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
                  style={{ color: 'var(--color-text-2)' }}
                >
                  {l.name}
                </motion.a>
              ))}
            </nav>
            <div className="flex items-center gap-2 pt-3" style={{ borderTop: '1px solid var(--color-border)' }}>
              <a href="https://github.com/krushiler-official" target="_blank" rel="noreferrer" className="btn-icon" aria-label="GitHub"><Github size={15} /></a>
              <a href="https://linkedin.com/in/krushil-prajapati" target="_blank" rel="noreferrer" className="btn-icon" aria-label="LinkedIn"><Linkedin size={15} /></a>
              <a href="/resume.pdf" download="Krushil_Prajapati_Resume.pdf" className="btn btn-primary py-1.5 px-4 text-sm ml-auto">
                <Download size={14} /> Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
