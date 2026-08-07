export default function WaveDivider({ bg = '#FBF7F0', fill = '#EDE8E0' }) {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: bg, lineHeight: 0, overflow: 'hidden', display: 'block' }}
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        style={{ display: 'block', width: '100%', height: '56px' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,38 C320,12 640,54 960,30 C1120,16 1300,44 1440,28 L1440,56 L0,56 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
