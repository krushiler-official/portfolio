import { motion } from 'framer-motion';

// Tweak: `y` controls slide distance, `duration` controls speed
const Reveal = ({
  children,
  delay = 0,
  y = 24,
  duration = 0.6,
  className = '',
  style = {},
  as = 'div',
}) => {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      style={style}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
