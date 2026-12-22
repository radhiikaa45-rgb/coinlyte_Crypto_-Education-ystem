import { useState } from 'react';
import type { LearningVisualKey } from '../../data/content';

interface ProceduralCryptoVisualProps {
  visualKey: LearningVisualKey;
  variant?: 'card' | 'video' | 'compact';
  className?: string;
}

/**
 * Custom architectural 3D-shaded inline SVG illustrations for every crypto topic
 * (including an unmistakably authentic Bitcoin brushed-gold medallion and bespoke
 * YouTube thumbnail compositions so zero visual slots look empty or generic).
 */
export function ProceduralCryptoVisual({
  visualKey,
  variant = 'card',
  className = '',
}: ProceduralCryptoVisualProps) {
  const uid = `${visualKey}-${variant}`;

  const renderArtwork = () => {
    switch (visualKey) {
      case 'bitcoin':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id={`bg-${uid}`} cx="50%" cy="48%" r="72%">
                <stop offset="0%" stopColor="#1E294A" />
                <stop offset="55%" stopColor="#090F22" />
                <stop offset="100%" stopColor="#05070E" />
              </radialGradient>
              <linearGradient id={`gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FCE7A6" />
                <stop offset="45%" stopColor="#D4A243" />
                <stop offset="100%" stopColor="#7C5819" />
              </linearGradient>
              <radialGradient id={`glow-${uid}`} cx="50%" cy="50%" r="48%">
                <stop offset="0%" stopColor="#D4A243" stopOpacity="0.28" />
                <stop offset="60%" stopColor="#3B82F6" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#05070E" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="640" height="360" fill={`url(#bg-${uid})`} />
            <circle cx="320" cy="180" r="175" fill={`url(#glow-${uid})`} />
            {/* Orbital technical rings */}
            <ellipse cx="320" cy="180" rx="188" ry="62" transform="rotate(-14 320 180)" fill="none" stroke="rgba(96,165,250,0.34)" strokeWidth="1.25" />
            <ellipse cx="320" cy="180" rx="158" ry="48" transform="rotate(18 320 180)" fill="none" stroke="rgba(224,242,254,0.34)" strokeWidth="1.25" />
            {/* Subtle coin shadow */}
            <ellipse cx="320" cy="296" rx="92" ry="12" fill="rgba(0,0,0,0.55)" />
            {/* Sculpted Bitcoin medallion */}
            <circle cx="320" cy="176" r="96" fill="#0B1124" stroke={`url(#gold-${uid})`} strokeWidth="11" />
            <circle cx="320" cy="176" r="80" fill="none" stroke="rgba(252,231,166,0.28)" strokeWidth="1.5" strokeDasharray="4 7" />
            <circle cx="320" cy="176" r="66" fill="#0F172E" stroke="rgba(212,162,67,0.55)" strokeWidth="1.5" />
            <text
              x="320"
              y="206"
              textAnchor="middle"
              fill={`url(#gold-${uid})`}
              fontSize="94"
              fontWeight="700"
              fontFamily="Outfit, sans-serif"
              transform="rotate(-10 320 176)"
            >
              ₿
            </text>
            {/* Orbiting nodes */}
            <circle cx="152" cy="158" r="5" fill="#60A5FA" />
            <circle cx="486" cy="204" r="4" fill="#FFFFFF" />
            <circle cx="448" cy="126" r="3.5" fill="#FCE7A6" />
          </svg>
        );

      case 'ethereum':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id={`bg-${uid}`} cx="50%" cy="50%" r="72%">
                <stop offset="0%" stopColor="#1B1F47" />
                <stop offset="55%" stopColor="#080D1F" />
                <stop offset="100%" stopColor="#05070E" />
              </radialGradient>
              <linearGradient id={`eth1-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#93C5FD" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
              <linearGradient id={`eth2-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#60A5FA" />
              </linearGradient>
            </defs>
            <rect width="640" height="360" fill={`url(#bg-${uid})`} />
            <ellipse cx="320" cy="182" rx="164" ry="52" transform="rotate(-18 320 182)" fill="none" stroke="rgba(186,230,253,0.42)" strokeWidth="1.5" />
            <ellipse cx="320" cy="182" rx="142" ry="44" transform="rotate(24 320 182)" fill="none" stroke="rgba(59,130,246,0.48)" strokeWidth="1.25" />
            {/* Faceted Octahedron */}
            <polygon points="320,66 248,184 320,224" fill={`url(#eth1-${uid})`} opacity="0.88" />
            <polygon points="320,66 392,184 320,224" fill={`url(#eth2-${uid})`} opacity="0.92" />
            <polygon points="320,238 248,196 320,296" fill="#2563EB" opacity="0.78" />
            <polygon points="320,238 392,196 320,296" fill="#60A5FA" opacity="0.88" />
            <line x1="320" y1="66" x2="320" y2="296" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          </svg>
        );

      case 'blockchain':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id={`bg-${uid}`} cx="50%" cy="50%" r="72%">
                <stop offset="0%" stopColor="#14203F" />
                <stop offset="100%" stopColor="#05070E" />
              </radialGradient>
              <linearGradient id={`line-${uid}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="50%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#60A5FA" />
              </linearGradient>
            </defs>
            <rect width="640" height="360" fill={`url(#bg-${uid})`} />
            <line x1="120" y1="180" x2="520" y2="180" stroke={`url(#line-${uid})`} strokeWidth="4" strokeOpacity="0.68" />
            {[160, 320, 480].map((cx, idx) => (
              <g key={cx} transform={`translate(${cx}, 180)`}>
                <polygon points="0,-54 48,-26 0,2 -48,-26" fill={idx === 1 ? '#1D4ED8' : '#141D36'} stroke="#93C5FD" strokeWidth="1.5" />
                <polygon points="-48,-26 0,2 0,56 -48,28" fill="#0B1226" stroke="rgba(96,165,250,0.48)" strokeWidth="1.25" />
                <polygon points="48,-26 0,2 0,56 48,28" fill={idx === 1 ? '#1E3A8A' : '#11182F'} stroke="rgba(224,242,254,0.62)" strokeWidth="1.25" />
              </g>
            ))}
          </svg>
        );

      case 'market':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id={`bg-${uid}`} cx="50%" cy="40%" r="76%">
                <stop offset="0%" stopColor="#142244" />
                <stop offset="100%" stopColor="#05070E" />
              </radialGradient>
              <linearGradient id={`wave-${uid}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id={`fill-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#05070E" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="640" height="360" fill={`url(#bg-${uid})`} />
            {[90, 150, 210, 270].map((y) => (
              <line key={y} x1="48" y1={y} x2="592" y2={y} stroke="rgba(148,163,184,0.1)" strokeWidth="1" />
            ))}
            {[110, 165, 220, 275, 330, 385, 440, 495].map((x, idx) => {
              const heights = [38, 62, 54, 98, 126, 84, 112, 146];
              const h = heights[idx];
              return (
                <rect
                  key={x}
                  x={x}
                  y={270 - h}
                  width="22"
                  height={h}
                  rx="2"
                  fill={idx % 2 === 0 ? 'rgba(59,130,246,0.3)' : 'rgba(224,242,254,0.22)'}
                  stroke={idx % 2 === 0 ? 'rgba(96,165,250,0.5)' : 'rgba(224,242,254,0.48)'}
                  strokeWidth="1"
                />
              );
            })}
            <path d="M48,255 C140,240 190,178 270,192 C350,206 390,118 470,136 C530,148 560,92 592,84 L592,285 L48,285 Z" fill={`url(#fill-${uid})`} />
            <path d="M48,255 C140,240 190,178 270,192 C350,206 390,118 470,136 C530,148 560,92 592,84" fill="none" stroke={`url(#wave-${uid})`} strokeWidth="3.5" />
          </svg>
        );

      case 'research':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id={`bg-${uid}`} cx="50%" cy="50%" r="72%">
                <stop offset="0%" stopColor="#162140" />
                <stop offset="100%" stopColor="#05070E" />
              </radialGradient>
            </defs>
            <rect width="640" height="360" fill={`url(#bg-${uid})`} />
            {/* Layered research sheets + lens */}
            <rect x="192" y="72" width="212" height="224" rx="12" fill="#0B1124" stroke="rgba(148,163,184,0.22)" strokeWidth="1.5" transform="rotate(-6 298 184)" />
            <rect x="218" y="64" width="212" height="224" rx="12" fill="#0E1730" stroke="rgba(96,165,250,0.38)" strokeWidth="1.5" />
            <line x1="250" y1="112" x2="352" y2="112" stroke="#60A5FA" strokeWidth="4" strokeLinecap="round" />
            <line x1="250" y1="142" x2="392" y2="142" stroke="rgba(148,163,184,0.32)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="250" y1="164" x2="372" y2="164" stroke="rgba(148,163,184,0.25)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="250" y1="186" x2="338" y2="186" stroke="rgba(186,230,253,0.48)" strokeWidth="2.5" strokeLinecap="round" />
            {/* Optical magnifying lens */}
            <circle cx="394" cy="212" r="52" fill="rgba(59,130,246,0.16)" stroke="#FFFFFF" strokeWidth="3" />
            <line x1="432" y1="248" x2="474" y2="290" stroke="#60A5FA" strokeWidth="8" strokeLinecap="round" />
          </svg>
        );

      case 'risk':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id={`bg-${uid}`} cx="50%" cy="48%" r="72%">
                <stop offset="0%" stopColor="#1B1B40" />
                <stop offset="100%" stopColor="#05070E" />
              </radialGradient>
              <linearGradient id={`shield-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#FFFFFF" />
              </linearGradient>
            </defs>
            <rect width="640" height="360" fill={`url(#bg-${uid})`} />
            <circle cx="320" cy="180" r="132" fill="none" stroke="rgba(96,165,250,0.16)" strokeWidth="1.5" strokeDasharray="6 8" />
            <circle cx="320" cy="180" r="168" fill="none" stroke="rgba(224,242,254,0.16)" strokeWidth="1" />
            <path
              d="M320,68 L414,104 L402,202 C394,244 360,276 320,296 C280,276 246,244 238,202 L226,104 Z"
              fill="rgba(15,23,48,0.88)"
              stroke={`url(#shield-${uid})`}
              strokeWidth="4"
            />
            <path
              d="M320,100 L386,126 L378,196 C372,226 348,250 320,264 C292,250 268,226 262,196 L254,126 Z"
              fill="rgba(59,130,246,0.1)"
              stroke="rgba(148,163,184,0.28)"
              strokeWidth="1.25"
            />
            <path
              d="M288,184 L310,206 L356,158"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );

      case 'fundamentals':
      default:
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id={`bg-${uid}`} cx="50%" cy="50%" r="74%">
                <stop offset="0%" stopColor="#162348" />
                <stop offset="100%" stopColor="#05070E" />
              </radialGradient>
            </defs>
            <rect width="640" height="360" fill={`url(#bg-${uid})`} />
            <g stroke="rgba(96,165,250,0.34)" strokeWidth="1.5">
              <line x1="180" y1="120" x2="320" y2="180" />
              <line x1="460" y1="120" x2="320" y2="180" />
              <line x1="180" y1="240" x2="320" y2="180" />
              <line x1="460" y1="240" x2="320" y2="180" />
              <line x1="180" y1="120" x2="180" y2="240" />
              <line x1="460" y1="120" x2="460" y2="240" />
              <line x1="180" y1="120" x2="460" y2="120" strokeOpacity="0.18" />
              <line x1="180" y1="240" x2="460" y2="240" strokeOpacity="0.18" />
            </g>
            {[
              [180, 120, '#3B82F6'],
              [460, 120, '#FFFFFF'],
              [180, 240, '#FFFFFF'],
              [460, 240, '#3B82F6'],
            ].map(([x, y, c]) => (
              <g key={`${x}-${y}`}>
                <circle cx={x as number} cy={y as number} r="18" fill="#0B1124" stroke={c as string} strokeWidth="2" />
                <circle cx={x as number} cy={y as number} r="5" fill={c as string} />
              </g>
            ))}
            <polygon points="320,118 374,149 374,211 320,242 266,211 266,149" fill="#0E1730" stroke="#60A5FA" strokeWidth="2.5" />
            <polygon points="320,144 352,180 320,216 288,180" fill="rgba(59,130,246,0.28)" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        );
    }
  };

  return (
    <div className={`relative overflow-hidden bg-[#05070E] ${className}`}>
      {renderArtwork()}
    </div>
  );
}

interface MediaThumbProps {
  src?: string;
  alt: string;
  visualKey: LearningVisualKey;
  className?: string;
  imgClassName?: string;
}

/**
 * Resilient image component enforcing zero broken images: falls back cleanly
 * to the matching custom 3D-shaded inline SVG illustration if any asset fails.
 */
export function MediaThumb({
  src,
  alt,
  visualKey,
  className = '',
  imgClassName = 'h-full w-full object-cover',
}: MediaThumbProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return <ProceduralCryptoVisual visualKey={visualKey} className={className} />;
  }

  return (
    <div className={`relative overflow-hidden bg-[#070B16] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
