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

      <div className="ocean-wave-band band-low">
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none">
          <path d="M0,90 C300,170 600,20 900,98 C1140,160 1300,50 1440,94 L1440,200 L0,200 Z" />
        </svg>
      </div>

      <div className="ocean-wave-band band-foam">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none">
          <path d="M0,62 C220,118 460,16 740,68 C1020,120 1240,24 1440,72 L1440,160 L0,160 Z" />
        </svg>
      </div>

      <span className="bg-bubble bb1" />
      <span className="bg-bubble bb2" />
      <span className="bg-bubble bb3" />
      <span className="bg-bubble bb4" />
      <span className="bg-bubble bb5" />
    </div>
  );
}
