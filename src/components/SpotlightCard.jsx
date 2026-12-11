import { useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Tweak: `maxTilt` (degrees) and `glowSize` (px) control intensity
const SpotlightCard = ({ children, className = '', style = {}, maxTilt = 7, glowSize = 300 }) => {
  const ref = useRef(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const springConfig = { stiffness: 200, damping: 25 };
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-maxTilt, maxTilt]), springConfig);

  const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onMove = useCallback((e) => {
    if (isTouch || prefersReduced) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx);
    rawY.set(ny);
    glowX.set(((e.clientX - rect.left) / rect.width) * 100);
    glowY.set(((e.clientY - rect.top) / rect.height) * 100);
  }, [isTouch, prefersReduced, rawX, rawY, glowX, glowY]);

  const onLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
    glowX.set(50);
    glowY.set(50);
  }, [rawX, rawY, glowX, glowY]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX: prefersReduced ? 0 : rotateX,
        rotateY: prefersReduced ? 0 : rotateY,
        transformStyle: 'preserve-3d',
        perspective: 800,
        position: 'relative',
        ...style,
      }}
      className={className}
    >
      {children}
      {/* Spotlight border glow */}
      <motion.span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          opacity: 0,
          background: `radial-gradient(${glowSize}px circle at ${glowX}px ${glowY}px, rgba(99,102,241,.18), transparent 70%)`,
          pointerEvents: 'none',
          transition: 'opacity 300ms',
        }}
        whileHover={{ opacity: 1 }}
      />
    </motion.div>
  );
};

export default SpotlightCard;
