import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Tweak: change duration (0.9s) or the letter stagger (0.04s) here
const LETTERS = 'Krushil'.split('');

const IntroLoader = ({ onDone }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem('intro_seen');
    if (seen) { onDone(); return; }
    setVisible(true);
    const t = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('intro_seen', '1');
      setTimeout(onDone, 600); // wait for exit animation
    }, 1400);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            background: 'var(--color-bg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
          aria-hidden="true"
        >
          {/* Letter-by-letter name reveal */}
          <div style={{ display: 'flex', gap: '0.05em', overflow: 'hidden' }}>
            {LETTERS.map((l, i) => (
              <motion.span
                key={i}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  display: 'inline-block',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 'clamp(2rem, 6vw, 3.5rem)',
                  letterSpacing: '-0.03em',
                  color: 'var(--color-text)',
                }}
              >
                {l}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              style={{
                display: 'inline-block',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(2rem, 6vw, 3.5rem)',
                color: 'var(--color-primary)',
              }}
            >
              .
            </motion.span>
          </div>

          {/* Thin loading bar */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.0, ease: 'easeInOut' }}
            style={{
              width: '120px',
              height: '2px',
              borderRadius: '9999px',
              background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))',
              transformOrigin: 'left',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroLoader;
