import { useRef, useState, useCallback } from 'react';
import { motion, useSpring } from 'framer-motion';

// Tweak: `strength` (0–1) controls how far the button pulls toward cursor
const MagneticButton = ({ children, strength = 0.35, className = '', style = {} }) => {
  const ref = useRef(null);
  const [shimmer, setShimmer] = useState({ x: 0, active: false });

  const x = useSpring(0, { stiffness: 300, damping: 20 });
  const y = useSpring(0, { stiffness: 300, damping: 20 });

  const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onMove = useCallback((e) => {
    if (isTouch || prefersReduced) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
    // shimmer position as % of button width
    setShimmer({ x: ((e.clientX - rect.left) / rect.width) * 100, active: true });
  }, [isTouch, prefersReduced, strength, x, y]);

  const onLeave = useCallback(() => {
    x.set(0);
    y.set(0);
    setShimmer(s => ({ ...s, active: false }));
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      style={{ x, y, display: 'inline-flex', position: 'relative', ...style }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
    >
      {children}
      {/* Shimmer sweep overlay */}
      {shimmer.active && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            background: `radial-gradient(circle at ${shimmer.x}% 50%, rgba(255,255,255,.15) 0%, transparent 60%)`,
            pointerEvents: 'none',
          }}
        />
      )}
    </motion.div>
  );
};

export default MagneticButton;
