import { useScroll, useSpring, motion } from 'framer-motion';

// Tweak: change scaleX spring stiffness/damping for snappier or lazier feel
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{
        scaleX,
        transformOrigin: 'left',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))',
        zIndex: 9999,
      }}
      aria-hidden="true"
    />
  );
};

export default ScrollProgress;
