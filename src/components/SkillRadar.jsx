import { useState } from 'react';
import { motion } from 'framer-motion';
import skillsData from '../data/skills.json';

// ── Data: pick the top skill from each category for the radar ──
// Tweak: swap out entries or add more — keep total between 5–8 for readability
const RADAR_SKILLS = [
  { label: 'React.js',     value: 90, category: 'Frontend'  },
  { label: 'JavaScript',   value: 85, category: 'Frontend'  },
  { label: 'Tailwind CSS', value: 88, category: 'Frontend'  },
  { label: 'Node.js',      value: 70, category: 'Backend'   },
  { label: 'Python',       value: 85, category: 'Languages' },
  { label: 'MongoDB',      value: 75, category: 'Backend'   },
  { label: 'Git',          value: 85, category: 'Tools'     },
  { label: 'Docker',       value: 80, category: 'Tools'     },
];

const SIZE   = 280;          // SVG viewport size (px) — tweak for bigger/smaller
const CX     = SIZE / 2;
const CY     = SIZE / 2;
const RADIUS = SIZE * 0.38;  // outer ring radius — tweak 0.3–0.45
const LEVELS = 4;            // concentric rings — tweak 3–5

// Convert polar → cartesian
const polar = (angle, r) => ({
  x: CX + r * Math.cos(angle - Math.PI / 2),
  y: CY + r * Math.sin(angle - Math.PI / 2),
});

// Build SVG polygon points string from values
const buildPath = (skills, scale = 1) => {
  const n = skills.length;
  return skills
    .map((s, i) => {
      const angle = (2 * Math.PI * i) / n;
      const r = (s.value / 100) * RADIUS * scale;
      const { x, y } = polar(angle, r);
      return `${x},${y}`;
    })
    .join(' ');
};

const CATEGORY_COLORS = {
  Frontend:  'var(--color-primary)',
  Backend:   'var(--color-secondary)',
  Languages: '#34d399',
  Tools:     '#fb923c',
};

const SkillRadar = () => {
  const [hovered, setHovered] = useState(null);
  const n = RADAR_SKILLS.length;

  // Grid rings
  const rings = Array.from({ length: LEVELS }, (_, i) => (i + 1) / LEVELS);

  // Axis lines + labels
  const axes = RADAR_SKILLS.map((s, i) => {
    const angle    = (2 * Math.PI * i) / n;
    const outer    = polar(angle, RADIUS);
    const labelPos = polar(angle, RADIUS + 22); // {x,y} position for the SVG <text>
    return { ...s, angle, outer, labelPos };    // s.label stays as the string
  });

  // Animated polygon path (starts at 0, grows to full)
  const fullPath = buildPath(RADAR_SKILLS);

  return (
    <div className="card p-6 flex flex-col items-center gap-4">
      {/* Title */}
      <div className="w-full flex items-center justify-between mb-1">
        <h3 className="font-display font-semibold text-sm" style={{ color: 'var(--color-text)' }}>
          Skill Radar
        </h3>
        {hovered && (
          <motion.span
            key={hovered.label}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-mono px-2 py-0.5 rounded-full"
            style={{
              background: 'rgba(99,102,241,.12)',
              border: '1px solid rgba(99,102,241,.3)',
              color: 'var(--color-primary-2)',
            }}
          >
            {hovered.label} — {hovered.value}%
          </motion.span>
        )}
      </div>

      {/* SVG radar */}
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        width="100%"
        style={{ maxWidth: SIZE, overflow: 'visible' }}
        aria-label="Skill radar chart"
        role="img"
      >
        {/* Concentric grid rings */}
        {rings.map((r, i) => {
          const pts = RADAR_SKILLS.map((_, j) => {
            const angle = (2 * Math.PI * j) / n;
            const { x, y } = polar(angle, RADIUS * r);
            return `${x},${y}`;
          }).join(' ');
          return (
            <polygon
              key={i}
              points={pts}
              fill="none"
              stroke="var(--color-border)"
              strokeWidth="1"
              opacity={0.6}
            />
          );
        })}

        {/* Axis lines */}
        {axes.map((ax, i) => (
          <line
            key={i}
            x1={CX} y1={CY}
            x2={ax.outer.x} y2={ax.outer.y}
            stroke="var(--color-border)"
            strokeWidth="1"
            opacity={0.5}
          />
        ))}

        {/* Filled skill polygon — animated on mount */}
        <motion.polygon
          points={fullPath}
          fill="rgba(99,102,241,.15)"
          stroke="var(--color-primary)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          initial={{ opacity: 0, scale: 0.3 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: `${CX}px ${CY}px` }}
        />

        {/* Axis labels */}
        {axes.map((ax, i) => {
          const isLeft  = ax.labelPos.x < CX - 10;
          const isRight = ax.labelPos.x > CX + 10;
          const anchor  = isLeft ? 'end' : isRight ? 'start' : 'middle';
          return (
            <text
              key={i}
              x={ax.labelPos.x}
              y={ax.labelPos.y}
              textAnchor={anchor}
              dominantBaseline="middle"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              fill="var(--color-text-3)"
            >
              {ax.label}
            </text>
          );
        })}

        {/* Data point dots — interactive */}
        {axes.map((ax, i) => {
          const angle = (2 * Math.PI * i) / n;
          const r     = (ax.value / 100) * RADIUS;
          const { x, y } = polar(angle, r);
          const color = CATEGORY_COLORS[ax.category] || 'var(--color-primary)';
          return (
            <motion.circle
              key={i}
              cx={x} cy={y} r={4}
              fill={color}
              stroke="var(--color-bg)"
              strokeWidth="2"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.6 + i * 0.06 }}
              style={{ transformOrigin: `${x}px ${y}px`, cursor: 'pointer' }}
              whileHover={{ scale: 1.8 }}
              onMouseEnter={() => setHovered(ax)}
              onMouseLeave={() => setHovered(null)}
            />
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-3 mt-1">
        {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
          <span key={cat} className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--color-text-3)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, display: 'inline-block' }} />
            {cat}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillRadar;
