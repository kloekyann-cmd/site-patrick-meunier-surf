export default function OceanDivider() {
  /*
   * Layout strategy to eliminate edge artefacts at ±18 px vertical amplitude:
   *
   * Container  : 88 px tall, overflow:hidden, gradient background so any
   *              residual gap at top or bottom shows the right colour.
   *
   * Outer divs : top:-20px, height:128px  →  extend 20 px above AND 20 px
   *              below the container (both clipped).  Carries horizontal drift
   *              only (wave-drift, translateX).
   *
   * Inner divs : carry vertical oscillation (wave-rise, translateY ±18 px).
   *              Worst-case window seen through the container:
   *                translateY=-18  →  SVG y 38…126  (within 0…128)  ✓
   *                translateY=+18  →  SVG y  2… 90  (within 0…128)  ✓
   *
   * SVG paths  : viewBox 2880×128, two full wave periods each — seamless
   *              loop when wave-drift moves -50 % of the 200 %-wide outer div.
   *              Paths close at y=128 so the navy fill always reaches the
   *              bottom of the SVG regardless of clipping position.
   */
  return (
    <div
      aria-hidden="true"
      style={{
        background: 'linear-gradient(to bottom, #FBF7F0 0%, #0a2540 100%)',
        height: '88px',
        position: 'relative',
        overflow: 'hidden',
        lineHeight: 0,
      }}
    >
      {/* Couche arrière — marine intermédiaire, dérive 20 s, houle 9 s */}
      <div
        style={{
          position: 'absolute',
          top: '-20px',
          left: 0,
          width: '200%',
          height: '128px',
          animation: 'wave-drift 20s linear infinite',
        }}
      >
        <div style={{ animation: 'wave-rise 9s ease-in-out infinite' }}>
          <svg
            viewBox="0 0 2880 128"
            preserveAspectRatio="none"
            style={{ display: 'block', width: '100%', height: '128px' }}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Médiane y=55, crête y=33, creux y=77 — 2 périodes */}
            <path
              d="M0,55 C200,33 520,38 720,55 C920,72 1240,77 1440,55 C1640,33 1960,38 2160,55 C2360,72 2680,77 2880,55 L2880,128 L0,128 Z"
              fill="#163558"
            />
          </svg>
        </div>
      </div>

      {/* Couche avant — marine profond, dérive 15 s, houle 9 s décalée −3 s */}
      <div
        style={{
          position: 'absolute',
          top: '-20px',
          left: 0,
          width: '200%',
          height: '128px',
          animation: 'wave-drift 15s linear infinite',
        }}
      >
        <div style={{ animation: 'wave-rise 9s ease-in-out -3s infinite' }}>
          <svg
            viewBox="0 0 2880 128"
            preserveAspectRatio="none"
            style={{ display: 'block', width: '100%', height: '128px' }}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Médiane y=72, crête y=52, creux y=92 — 2 périodes */}
            <path
              d="M0,72 C240,52 480,52 720,72 C960,92 1200,92 1440,72 C1680,52 1920,52 2160,72 C2400,92 2640,92 2880,72 L2880,128 L0,128 Z"
              fill="#0a2540"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
