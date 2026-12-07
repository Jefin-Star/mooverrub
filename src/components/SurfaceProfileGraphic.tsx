import React from 'react';
import { SurfaceProfileType } from '../data/products';

interface SurfaceProfileGraphicProps {
  profileType: SurfaceProfileType;
  surfaceCode: string;
  thicknesses: string;
}

export const SurfaceProfileGraphic: React.FC<SurfaceProfileGraphicProps> = ({
  profileType,
  surfaceCode,
  thicknesses,
}) => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#EEF3F5] select-none">
      {/* Subtle architectural blueprint grid */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${profileType}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#133C50"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          </pattern>

          <pattern
            id={`granule-${profileType}`}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="3" r="0.7" fill="#FFFFFF" fillOpacity="0.12" />
            <circle cx="8" cy="2" r="0.6" fill="#1AA3AE" fillOpacity="0.18" />
            <circle cx="5" cy="9" r="0.8" fill="#FFFFFF" fillOpacity="0.09" />
            <circle cx="10" cy="10" r="0.5" fill="#94A3B8" fillOpacity="0.2" />
          </pattern>
        </defs>

        <rect width="400" height="300" fill="#EAEFF2" />
        <rect width="400" height="300" fill={`url(#grid-${profileType})`} />

        {profileType === 'four-side-interlock' && (
          <g transform="translate(54, 42)">
            {/* Shadow slab */}
            <rect x="6" y="18" width="286" height="196" rx="4" fill="#0D2B3B" fillOpacity="0.14" />
            {/* Main interlocking tile assembly (2x2 grid) */}
            <g>
              {/* Top-left tile */}
              <path
                d="M 10 10 H 146 V 42 C 158 42 158 66 146 66 V 104 H 104 C 104 116 80 116 80 104 H 10 Z"
                fill="#1D262B"
                stroke="#286688"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              {/* Top-right tile */}
              <path
                d="M 150 10 H 286 V 104 H 216 C 216 92 192 92 192 104 H 150 V 66 C 162 66 162 42 150 42 Z"
                fill="#222C32"
                stroke="#1AA3AE"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              {/* Bottom-left tile */}
              <path
                d="M 10 108 H 80 C 80 120 104 120 104 108 H 146 V 148 C 134 148 134 172 146 172 V 202 H 10 Z"
                fill="#222C32"
                stroke="#1AA3AE"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              {/* Bottom-right tile */}
              <path
                d="M 150 108 H 192 C 192 96 216 96 216 108 H 286 V 202 H 150 V 172 C 138 172 138 148 150 148 Z"
                fill="#1A2227"
                stroke="#286688"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              {/* Outer 4-side protruding locking tabs */}
              <rect x="64" y="0" width="28" height="10" rx="2" fill="#1D262B" stroke="#1AA3AE" strokeOpacity="0.6" />
              <rect x="204" y="0" width="28" height="10" rx="2" fill="#222C32" stroke="#1AA3AE" strokeOpacity="0.6" />
              <rect x="64" y="202" width="28" height="10" rx="2" fill="#222C32" stroke="#1AA3AE" strokeOpacity="0.6" />
              <rect x="204" y="202" width="28" height="10" rx="2" fill="#1A2227" stroke="#1AA3AE" strokeOpacity="0.6" />
              <rect x="0" y="48" width="10" height="24" rx="2" fill="#1D262B" stroke="#1AA3AE" strokeOpacity="0.6" />
              <rect x="0" y="144" width="10" height="24" rx="2" fill="#222C32" stroke="#1AA3AE" strokeOpacity="0.6" />
              <rect x="286" y="48" width="10" height="24" rx="2" fill="#222C32" stroke="#1AA3AE" strokeOpacity="0.6" />
              <rect x="286" y="144" width="10" height="24" rx="2" fill="#1A2227" stroke="#1AA3AE" strokeOpacity="0.6" />
              <rect x="10" y="10" width="276" height="192" fill={`url(#granule-${profileType})`} />
            </g>
            {/* Thickness edge bar */}
            <rect x="10" y="216" width="276" height="12" rx="2" fill="#133C50" />
            <rect x="10" y="216" width="276" height="4" fill="#1AA3AE" fillOpacity="0.55" />
          </g>
        )}

        {profileType === 'rubber-tile' && (
          <g transform="translate(50, 38)">
            {/* Perspective modular square rubber tiles */}
            <polygon points="35,24 275,24 300,206 10,206" fill="#0D2B3B" fillOpacity="0.14" transform="translate(6,10)" />
            <polygon points="35,24 275,24 300,206 10,206" fill="#1C2429" stroke="#286688" strokeWidth="1.5" />
            <polygon points="35,24 275,24 300,206 10,206" fill={`url(#granule-${profileType})`} />
            {/* Beveled architectural tile seams */}
            <line x1="155" y1="24" x2="155" y2="206" stroke="#0D2B3B" strokeWidth="3" />
            <line x1="155" y1="24" x2="155" y2="206" stroke="#1AA3AE" strokeOpacity="0.5" strokeWidth="1" />
            <line x1="23" y1="112" x2="288" y2="112" stroke="#0D2B3B" strokeWidth="3" />
            <line x1="23" y1="112" x2="288" y2="112" stroke="#1AA3AE" strokeOpacity="0.5" strokeWidth="1" />
            {/* Heavy-duty 30mm thick front bevel */}
            <polygon points="10,206 300,206 296,228 14,228" fill="#133C50" />
            <polygon points="10,206 300,206 298,212 12,212" fill="#286688" />
          </g>
        )}

        {profileType === 'eva-puzzle' && (
          <g transform="translate(62, 42)">
            {/* Shadow */}
            <rect x="6" y="14" width="268" height="196" rx="6" fill="#0D2B3B" fillOpacity="0.12" />
            {/* Soft cushioned 4-quadrant EVA tiles in brand-harmonized playful tones */}
            {/* Top-left: Teal */}
            <path
              d="M 8 8 H 134 V 44 C 148 44 148 68 134 68 V 104 H 82 C 82 118 58 118 58 104 H 8 Z"
              fill="#1AA3AE"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            {/* Top-right: Steel Blue */}
            <path
              d="M 138 8 H 264 V 104 H 212 C 212 90 188 90 188 104 H 138 V 68 C 152 68 152 44 138 44 Z"
              fill="#286688"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            {/* Bottom-left: Warm Amber */}
            <path
              d="M 8 108 H 58 C 58 122 82 122 82 108 H 134 V 144 C 120 144 120 168 134 168 V 202 H 8 Z"
              fill="#E5A93C"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            {/* Bottom-right: Deep Navy */}
            <path
              d="M 138 108 H 188 C 188 94 212 94 212 108 H 264 V 202 H 138 V 168 C 124 168 124 144 138 144 Z"
              fill="#133C50"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            {/* Soft crosshatch tactile foam dot texture */}
            <g fill="#FFFFFF" fillOpacity="0.16">
              <circle cx="45" cy="48" r="2.5" />
              <circle cx="65" cy="48" r="2.5" />
              <circle cx="45" cy="68" r="2.5" />
              <circle cx="65" cy="68" r="2.5" />
              <circle cx="195" cy="48" r="2.5" />
              <circle cx="215" cy="48" r="2.5" />
              <circle cx="195" cy="68" r="2.5" />
              <circle cx="215" cy="68" r="2.5" />
            </g>
            {/* Cushioned foam edge */}
            <rect x="8" y="208" width="256" height="10" rx="3" fill="#0D2B3B" fillOpacity="0.25" />
          </g>
        )}

        {profileType === 'amoeba-top' && (
          <g transform="translate(52, 42)">
            <rect x="6" y="12" width="292" height="196" rx="4" fill="#0D2B3B" fillOpacity="0.15" />
            <rect x="0" y="0" width="292" height="196" rx="4" fill="#1C2327" stroke="#286688" strokeWidth="1.5" />
            {/* Amoeba traction pattern */}
            <g fill="#2A343B" stroke="#1AA3AE" strokeOpacity="0.35" strokeWidth="1">
              {[0, 1, 2, 3].map((row) =>
                [0, 1, 2, 3, 4].map((col) => {
                  const x = 26 + col * 56 + (row % 2 === 1 ? 24 : 0);
                  const y = 26 + row * 46;
                  if (x > 266) return null;
                  return (
                    <path
                      key={`${row}-${col}`}
                      d={`M ${x} ${y - 10} C ${x + 12} ${y - 12}, ${x + 18} ${y - 2}, ${x + 12} ${y + 8} C ${x + 6} ${y + 16}, ${x - 8} ${y + 14}, ${x - 14} ${y + 4} C ${x - 18} ${y - 6}, ${x - 10} ${y - 8}, ${x} ${y - 10} Z`}
                    />
                  );
                })
              )}
            </g>
            <rect x="0" y="0" width="292" height="196" rx="4" fill={`url(#granule-${profileType})`} />
            <rect x="0" y="200" width="292" height="10" rx="2" fill="#133C50" />
          </g>
        )}

        {profileType === 'rubber-hollow' && (
          <g transform="translate(52, 42)">
            {/* Underlying drainage shadow plane */}
            <rect x="6" y="12" width="292" height="196" rx="4" fill="#0D2B3B" fillOpacity="0.16" />
            {/* Outer heavy rubber frame */}
            <rect x="0" y="0" width="292" height="196" rx="4" fill="#1B2226" stroke="#286688" strokeWidth="1.5" />
            {/* Open drainage octagonal/circular hollow matrix */}
            <g>
              {[0, 1, 2, 3].map((row) =>
                [0, 1, 2, 3, 4, 5].map((col) => {
                  const cx = 30 + col * 46;
                  const cy = 28 + row * 46;
                  return (
                    <g key={`${row}-${col}`}>
                      <circle cx={cx} cy={cy} r="14" fill="#DDE5E9" />
                      <circle cx={cx} cy={cy} r="14" fill="none" stroke="#1AA3AE" strokeOpacity="0.5" strokeWidth="1.5" />
                      <circle cx={cx + 23} cy={cy + 23} r="5.5" fill="#DDE5E9" opacity={row < 3 && col < 5 ? 1 : 0} />
                    </g>
                  );
                })
              )}
            </g>
            <rect x="0" y="200" width="292" height="12" rx="2" fill="#133C50" />
          </g>
        )}

        {profileType === 'polypropylene-door' && (
          <g transform="translate(52, 42)">
            <rect x="6" y="10" width="292" height="196" rx="3" fill="#0D2B3B" fillOpacity="0.14" />
            {/* Heavy non-slip rubber border */}
            <rect x="0" y="0" width="292" height="196" rx="3" fill="#171E22" />
            {/* Polypropylene ribbed scraper core */}
            <rect x="14" y="14" width="264" height="168" rx="2" fill="#233742" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((idx) => (
              <g key={idx}>
                <rect
                  x="22"
                  y={22 + idx * 14}
                  width="248"
                  height="7"
                  rx="2"
                  fill={idx % 2 === 0 ? '#133C50' : '#286688'}
                />
                <rect
                  x="22"
                  y={22 + idx * 14}
                  width="248"
                  height="2"
                  rx="1"
                  fill="#1AA3AE"
                  fillOpacity="0.35"
                />
              </g>
            ))}
            <rect x="0" y="200" width="292" height="8" rx="2" fill="#133C50" />
          </g>
        )}
      </svg>

      {/* Clean unboxed technical footer label inside canvas */}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#133C50]/10 bg-white/85 px-4 py-2 text-xs text-[#334E5E] backdrop-blur-sm">
        <span className="font-mono font-medium tracking-tight text-[#133C50] tabular-nums">
          {surfaceCode}
        </span>
        <span className="font-mono text-[#4A6572] tabular-nums">{thicknesses}</span>
      </div>
    </div>
  );
};
