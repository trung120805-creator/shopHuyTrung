export default function OceanBackground() {
  return (
    <div className="ocean-bg" aria-hidden="true">
      <div className="ocean-caustic c1" />
      <div className="ocean-caustic c2" />
      <div className="ocean-wave-band band-top">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none">
          <path d="M0,74 C240,140 480,10 720,76 C960,142 1200,18 1440,78 L1440,160 L0,160 Z" />
        </svg>
      </div>
      <div className="ocean-wave-band band-mid">
        <svg viewBox="0 0 1440 180" preserveAspectRatio="none">
          <path d="M0,96 C260,24 520,152 780,84 C1040,16 1240,136 1440,76 L1440,180 L0,180 Z" />
        </svg>
      </div>
    </div>
  );
}
