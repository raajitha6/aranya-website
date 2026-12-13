const PATHS = {
  'wave-down': 'M0,48 C280,104 620,6 960,48 C1240,82 1380,22 1440,36 L1440,120 L0,120 Z',
  'wave-up': 'M0,84 C340,18 680,104 1060,42 C1260,10 1380,42 1440,56 L1440,120 L0,120 Z',
  'gentle-arch': 'M0,92 C360,18 1080,18 1440,92 L1440,120 L0,120 Z',
  'ribbon-dip': 'M0,26 C380,96 980,8 1440,68 L1440,120 L0,120 Z',
};

export default function CurvedDivider({
  fill,
  variant = 'wave-down',
  className = '',
  flip = false,
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative z-10 w-full overflow-hidden leading-none ${className}`}
      style={{ transform: flip ? 'scaleY(-1)' : undefined }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-[42px] w-full sm:h-[64px] lg:h-[82px]"
      >
        <path d={PATHS[variant]} fill={fill} />
      </svg>
    </div>
  );
}
