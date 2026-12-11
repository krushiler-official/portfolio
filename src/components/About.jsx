import { GraduationCap, Layers, MapPin } from 'lucide-react';
import profile from '../assets/images/profile.png';
import Reveal from './Reveal';
import Counter from './Counter';
import Marquee from './Marquee';

// Tweak: update `to` values to match your real stats
const stats = [
  { icon: <GraduationCap size={18} />, label: 'CGPA', to: 85, suffix: '/10', display: null, sub: 'Computer Engineering' },
  { icon: <Layers size={18} />,        label: 'Projects Shipped', to: 10, suffix: '+', sub: 'Full Stack & AI' },
  { icon: <MapPin size={18} />,        label: 'Location', to: null, suffix: '', display: 'Ahmedabad', sub: 'Gujarat, India' },
];

const About = () => (
  <section id="about" className="py-24 relative" style={{ background: 'var(--color-bg)' }}>
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <Reveal className="mb-14">
        <span className="section-label mb-4 inline-flex">About</span>
        <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
          Building products that <span className="text-gradient">matter</span>
        </h2>
      </Reveal>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Photo */}
        <Reveal delay={0.08} className="relative">
          <div className="rounded-2xl overflow-hidden aspect-[4/5] max-w-sm" style={{ border: '1px solid var(--color-border)' }}>
            <img src={profile} alt="Krushil Prajapati" className="w-full h-full object-cover" loading="lazy" />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-4 -right-4 sm:right-8 card px-4 py-3 flex items-center gap-2.5">
            <span className="dot-live" />
            <span className="text-sm font-medium" style={{ color: 'var(--color-text-2)' }}>
              Available for opportunities
            </span>
          </div>
        </Reveal>

        {/* Bio + marquee + stats */}
        <Reveal delay={0.16} className="space-y-6 pt-2">
          <p className="text-base leading-relaxed" style={{ color: 'var(--color-text-2)' }}>
            I'm a final-year B.Tech Computer Engineering student (graduating 2026) with a passion for
            building fast, user-focused web products. I work across the full stack — from React frontends
            to Node/FastAPI backends — and increasingly integrate AI to make products smarter.
          </p>
          <p className="text-base leading-relaxed" style={{ color: 'var(--color-text-2)' }}>
            I'm targeting early-career and founding engineer roles at startups where I can own
            features end-to-end and make a real impact.
          </p>

          {/* Marquee tech ticker */}
          <div className="py-2">
            <Marquee />
          </div>

          {/* Stats grid with animated counters */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.24 + i * 0.08} className="card p-4 flex items-start gap-3">
                <div className="mt-0.5 shrink-0" style={{ color: 'var(--color-primary)' }}>{s.icon}</div>
                <div>
                  <p className="font-display font-bold text-sm" style={{ color: 'var(--color-text)' }}>
                    {s.to !== null
                      ? <Counter to={s.to} suffix={s.suffix} />
                      : s.display}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-3)' }}>{s.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
