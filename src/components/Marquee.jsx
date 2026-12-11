import { useRef } from 'react';

// Tweak: `speed` (px/s) controls scroll velocity; add/remove items in the arrays below
const ROW_1 = ['React', 'TypeScript', 'Node.js', 'Python', 'Tailwind CSS', 'FastAPI', 'MongoDB', 'PostgreSQL', 'Docker', 'Git'];
const ROW_2 = ['Next.js', 'Vite', 'Framer Motion', 'REST APIs', 'OpenAI API', 'LangChain', 'Firebase', 'Linux', 'Figma', 'VS Code'];

const MarqueeRow = ({ items, reverse = false, speed = 40 }) => {
  const doubled = [...items, ...items]; // duplicate for seamless loop
  const duration = (items.length * 120) / speed; // auto-scale duration to item count

  return (
    <div
      className="marquee-row"
      style={{ '--duration': `${duration}s`, '--direction': reverse ? 'reverse' : 'normal' }}
    >
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

const Marquee = () => (
  <div className="marquee-wrapper" aria-hidden="true">
    <MarqueeRow items={ROW_1} />
    <MarqueeRow items={ROW_2} reverse />
  </div>
);

export default Marquee;
