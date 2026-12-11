import { useEffect, useRef } from 'react';

// Tweak: change size (600px) and opacity (0.06) to adjust intensity
const CursorGlow = () => {
  const ref = useRef(null);

  useEffect(() => {
    // Disable on touch devices and reduced-motion
    const isTouch = window.matchMedia('(hover: none)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReduced) return;

    const el = ref.current;
    if (!el) return;

    let raf;
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;

    const onMove = (e) => {
      cx = e.clientX;
      cy = e.clientY;
    };

    const tick = () => {
      el.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,.06) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 1,
        willChange: 'transform',
      }}
    />
  );
};

export default CursorGlow;
