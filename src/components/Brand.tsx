
export function GrooveMark({
  className = 'w-7 h-7',
  color = '#f08d27',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="18.5" stroke={color} strokeWidth="3.8" />
      <path
        d="M8.5 27.2C14.8 27.2 16.4 19.8 24 19.8C31.6 19.8 33.2 27.2 39.5 27.2"
        stroke={color}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * High-craft organic topographic contour overlay matching the original
 * matte navy box and warm-white Groove Career Cards deck photography.
 */
export function TopoOverlay({
  stroke = 'rgba(17, 34, 51, 0.08)',
  className = 'absolute inset-0 w-full h-full pointer-events-none',
  seed = 0,
}: {
  stroke?: string;
  className?: string;
  seed?: number;
}) {
  const flipX = seed % 2 === 1 ? -1 : 1;
  const flipY = seed % 4 >= 2 ? -1 : 1;
  return (
    <svg
      viewBox="0 0 260 360"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={className}
      aria-hidden="true"
      style={{ transform: `scale(${flipX}, ${flipY})` }}
    >
      <g stroke={stroke} strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
        {/* Upper-left elevation ridge */}
        <path d="M-24 62 C 18 54, 48 24, 72 -18" />
        <path d="M-24 94 C 28 84, 74 44, 102 -18" />
        <path d="M-24 128 C 36 116, 98 66, 134 -18" />
        <path d="M-24 166 C 46 146, 118 96, 168 -16" />
        <path d="M-12 204 C 60 176, 146 122, 206 -14" />
        {/* Closed topographic peak top-right */}
        <path d="M188 46 C 212 24, 248 28, 254 62 C 259 94, 234 118, 204 112 C 174 106, 166 68, 188 46 Z" />
        <path d="M202 58 C 216 45, 236 48, 239 66 C 242 84, 226 96, 210 92 C 194 88, 190 70, 202 58 Z" />
        {/* Sweeping saddle contours across center */}
        <path d="M-24 244 C 42 216, 102 224, 152 184 C 196 148, 236 154, 284 126" />
        <path d="M-24 282 C 36 254, 96 266, 154 226 C 204 192, 240 198, 284 168" />
        <path d="M-20 322 C 44 294, 108 308, 164 268 C 212 234, 244 242, 284 212" />
        {/* Lower-left closed basin */}
        <path d="M16 322 C 38 296, 86 298, 98 326 C 110 354, 78 374, 42 368 C 12 362, 0 340, 16 322 Z" />
        <path d="M34 328 C 48 314, 72 316, 78 332 C 84 348, 66 356, 48 352 C 32 348, 24 338, 34 328 Z" />
        {/* Lower-right elevation curves */}
        <path d="M124 378 C 166 332, 212 308, 284 262" />
        <path d="M168 378 C 202 344, 236 326, 284 294" />
        <path d="M210 378 C 234 358, 256 344, 284 326" />
      </g>
    </svg>
  );
}

/**
 * Authentic physical anchor card ("Needs Met" / "Needs Not Met")
 */
export function AnchorCard({
  label,
  tone,
}: {
  label: 'Needs Met' | 'Needs Not Met';
  tone: 'met' | 'unmet';
}) {
  const accent = tone === 'met' ? '#6CA13B' : '#C94A3D';
  return (
    <div className="relative inline-flex items-center justify-center rounded-xl paper-texture px-6 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.28)] border border-black/8 overflow-hidden select-none">
      <TopoOverlay stroke="rgba(17, 34, 51, 0.06)" seed={tone === 'met' ? 1 : 2} />
      <div
        className="absolute inset-[4px] rounded-[9px] pointer-events-none"
        style={{ border: `1px solid ${accent}55` }}
      />
      <span className="relative z-10 font-[var(--font-display)] text-sm sm:text-base font-bold tracking-[-0.01em] text-[#112233] flex items-center gap-2">
        <span
          className="inline-block w-2 h-2 rounded-full"
          style={{ backgroundColor: accent }}
        />
        {label}
      </span>
    </div>
  );
}
