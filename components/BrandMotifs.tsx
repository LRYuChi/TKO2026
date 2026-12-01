import React from 'react';

/**
 * Minimalist geometric Kendama emblem from the 2027 TKO key visual
 * (Two angular cup forms + circular tama + crisp vertical spike bar)
 */
export const KendamaMarkIcon: React.FC<{ className?: string }> = ({
  className = 'h-5 w-auto',
}) => (
  <svg
    viewBox="0 0 64 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    {/* Double angular cup wedges */}
    <path d="M2 2 L14 12 L2 22 Z" />
    <path d="M14 2 L26 12 L14 22 Z" />
    {/* Tama (sphere) */}
    <circle cx="40" cy="12" r="10" />
    {/* Vertical ken / spike bar */}
    <rect x="54" y="2" width="6.5" height="20" rx="1" />
  </svg>
);

/**
 * Dynamic kinetic kendama ribbon/swoosh emblem inspired by the 2027 invitation card
 * Appears horizontally in white on the cover band and vertically in black foil inside
 */
export const KineticSwooshMark: React.FC<{
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}> = ({ className = 'w-44 h-12', orientation = 'horizontal' }) => {
  if (orientation === 'vertical') {
    return (
      <svg
        viewBox="0 0 64 180"
        fill="currentColor"
        className={className}
        aria-hidden="true"
      >
        <path d="M48 6 C35 8 28 20 28 38 L28 52 C28 60 35 64 44 64 L48 64 L48 6 Z" />
        <path d="M28 54 L10 30 L10 62 L38 96 L56 108 L46 84 Z" />
        <path d="M36 96 C22 104 14 122 14 144 C14 156 14 166 14 174 L36 154 C36 142 42 132 52 128 C58 126 60 116 54 108 Z" />
        <ellipse cx="44" cy="146" rx="10" ry="15" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 56"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {/* Sweeping left cup curve */}
      <path d="M6 20 C12 38 30 46 58 46 C76 46 92 38 108 26 L94 18 C82 27 68 30 56 28 C44 26 42 18 46 14 L6 14 Z" />
      {/* Diagonal kinetic cross-stroke */}
      <path d="M62 48 L128 8 L142 14 L92 48 Z" />
      {/* Upper arc & tama curl */}
      <path d="M116 24 C132 14 156 12 178 18 C196 23 206 34 212 46 L184 46 C182 36 172 28 156 26 C144 24 134 28 128 34 L148 46 L124 46 Z" />
    </svg>
  );
};

/**
 * Signature 2027 Key Visual Graphic:
 * Concentric layered striped semi-circular discs radiating from the top edge
 * with soft layered paper drop shadows.
 */
export const StripedSunDiscs: React.FC<{
  className?: string;
  idPrefix?: string;
  compact?: boolean;
}> = ({ className = 'w-full h-full', idPrefix = 'hero-discs', compact = false }) => {
  const patternId = `${idPrefix}-stripes`;
  const shadowId = `${idPrefix}-shadow`;

  const radii = compact
    ? [240, 198, 158, 118, 80, 44]
    : [460, 385, 310, 238, 168, 102];

  const viewBox = compact ? '0 0 400 265' : '0 0 920 500';
  const cx = compact ? 200 : 460;
  const stripeGap = compact ? 9 : 13;
  const stripeHeight = compact ? 4.5 : 6.5;

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMin slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width="20"
          height={stripeGap}
          patternUnits="userSpaceOnUse"
        >
          <rect width="20" height={stripeGap} fill="#FAF9F4" />
          <rect width="20" height={stripeHeight} fill="#EEEC65" />
        </pattern>
        <filter id={shadowId} x="-15%" y="-10%" width="130%" height="145%">
          <feDropShadow
            dx="0"
            dy={compact ? '6' : '10'}
            stdDeviation={compact ? '7' : '12'}
            floodColor="#9E9B3E"
            floodOpacity="0.22"
          />
        </filter>
      </defs>

      {radii.map((r, idx) => (
        <circle
          key={r}
          cx={cx}
          cy="0"
          r={r}
          fill={`url(#${patternId})`}
          filter={`url(#${shadowId})`}
          opacity={0.96 - idx * 0.01}
        />
      ))}
    </svg>
  );
};

/**
 * Signature 2027 Inner-Spread Concentric Glowing Ripples
 */
export const ConcentricRipples: React.FC<{
  className?: string;
  tone?: 'on-lemon' | 'on-dark' | 'on-ivory';
}> = ({ className = '', tone = 'on-lemon' }) => {
  const strokeColor =
    tone === 'on-lemon'
      ? 'rgba(255, 255, 255, 0.42)'
      : tone === 'on-dark'
        ? 'rgba(238, 236, 101, 0.09)'
        : 'rgba(221, 216, 62, 0.25)';

  const rings = [52, 92, 134, 178, 224, 272, 322];

  return (
    <svg
      viewBox="0 0 680 680"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {rings.map((r, i) => (
        <circle
          key={r}
          cx="340"
          cy="340"
          r={r}
          stroke={strokeColor}
          strokeWidth={tone === 'on-lemon' ? Math.max(8, 16 - i * 1.1) : 2}
        />
      ))}
    </svg>
  );
};
