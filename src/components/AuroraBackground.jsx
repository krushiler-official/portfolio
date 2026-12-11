// Tweak: change `--aurora-duration` in index.css or the colors/sizes below
const AuroraBackground = () => (
  <div
    aria-hidden="true"
    style={{
      position: 'absolute',
      inset: 0,
      overflow: 'hidden',
      pointerEvents: 'none',
      zIndex: 0,
    }}
  >
    {/* Blob 1 — indigo, top-left */}
    <div className="aurora-blob" style={{
      width: '55vw', height: '55vw',
      top: '-15%', left: '-10%',
      background: 'radial-gradient(circle, rgba(99,102,241,.18) 0%, transparent 70%)',
      animationDuration: '18s',
      animationDelay: '0s',
    }} />
    {/* Blob 2 — violet, bottom-right */}
    <div className="aurora-blob" style={{
      width: '45vw', height: '45vw',
      bottom: '-10%', right: '-5%',
      background: 'radial-gradient(circle, rgba(167,139,250,.14) 0%, transparent 70%)',
      animationDuration: '22s',
      animationDelay: '-7s',
    }} />
    {/* Blob 3 — emerald, center */}
    <div className="aurora-blob" style={{
      width: '30vw', height: '30vw',
      top: '40%', left: '45%',
      background: 'radial-gradient(circle, rgba(16,185,129,.07) 0%, transparent 70%)',
      animationDuration: '26s',
      animationDelay: '-13s',
    }} />
  </div>
);

export default AuroraBackground;
